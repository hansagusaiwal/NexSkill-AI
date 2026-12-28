from unittest.mock import patch
import time
import unittest, sys, os, io, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ai-engine"))
tmp = tempfile.TemporaryDirectory()
os.environ["NEXSKILL_HOME"] = tmp.name
from app import app
from services.analysis import skills, analyze, read_resume
from services.model import rank

SAMPLE = (ROOT / "ai-engine/data/sample.txt").read_text()
HEAD = {"X-NexSkill": "1"}


def register(client, name):
    resp = client.post(
        "/api/register",
        headers=HEAD,
        data=dict(
            name=name,
            email=name + "@example.org",
            password="test-only-99",
            goal="Full Stack Developer",
            minutes="45",
        ),
    )
    assert resp.status_code == 200


class Tests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()
        register(self.client, self._testMethodName)

    def post(self, path, **fields):
        return self.client.post("/api/" + path, headers=HEAD, data=fields)

    def create(self):
        return self.post(
            "upload", role="Full Stack Developer", text=SAMPLE, jd="Docker React SQL"
        ).get_json()

    def test_alias(self):
        self.assertEqual(skills("JS, react.js, JavaScript"), ["JavaScript", "React"])

    def test_model(self):
        self.assertEqual(rank(SAMPLE)[0]["name"], "Web & interface design")
        self.assertEqual(rank("zz"), [])

    def test_scores(self):
        r = self.create()
        self.assertEqual(r["jobScore"], 66.7)
        self.assertIn("Docker", r["gaps"])
        self.assertIn("Education", r["sections"])
        self.assertNotIn("Java", r["found"])

    def test_personalization(self):
        r = self.create()
        path = f"report/{r['id']}/"
        self.post(path + "task", id="0")
        updated = self.post(
            path + "chat", question="What should I do today?"
        ).get_json()
        self.assertIn(r["plan"][1]["task"], updated["chat"][0]["reply"])
        self.assertIn(
            "Docker",
            self.post(path + "chat", question="What is missing?").get_json()["chat"][
                -1
            ]["reply"],
        )
        self.assertEqual(self.post(path + "task", id="0").get_json()["done"], {})

    def test_mentor_context(self):
        r = self.create()

        def ask(question):
            return self.post(f"report/{r['id']}/chat", question=question).get_json()[
                "chat"
            ][-1]["reply"]

        self.assertIn("volunteers", ask("What are my projects?"))
        self.assertIn("66.7%", ask("job match"))
        self.assertIn("Data Analyst", ask("compare Data Analyst"))
        self.assertIn("73%", ask("Explain my score"))

    def test_google_disabled(self):
        with patch("app.google_login.config", return_value=None):
            self.assertEqual(self.post("google", token="x").status_code, 503)

    @patch(
        "app.google_login.config",
        return_value={
            "projectId": "demo-project",
            "authDomain": "demo-project.firebaseapp.com",
        },
    )
    @patch("services.google_login.verify_firebase_token")
    def test_google_link(self, verify, config):
        email = self._testMethodName.lower() + "@example.org"
        verify.return_value = dict(
            sub="google123",
            iss="https://securetoken.google.com/demo-project",
            aud="demo-project",
            email_verified=True,
            email=email,
            firebase={"sign_in_provider": "google.com"},
            auth_time=int(time.time()),
        )
        report = self.create()
        self.post("logout")
        self.assertEqual(self.post("google", token="mock").status_code, 409)
        self.post("login", email=email, password="test-only-99")
        linked = self.post("google", token="mock", link="yes").get_json()
        self.assertTrue(linked["linked"])
        self.post("logout")
        self.assertEqual(
            self.client.get("/api/report/" + str(report["id"])).status_code, 401
        )
        signed = self.post("google", token="mock").get_json()
        self.assertEqual(signed["history"][0]["id"], report["id"])
        self.post("logout")
        verify.return_value.update(sub="otherid", email="newgoogle@example.org")
        self.assertEqual(self.post("google", token="mock").get_json()["history"], [])
        self.assertEqual(
            self.client.get("/api/report/" + str(report["id"])).status_code, 404
        )
        self.post("logout")
        for change in [
            dict(iss="bad"),
            dict(aud="other"),
            dict(email_verified=False),
            dict(firebase={"sign_in_provider": "password"}),
            dict(auth_time=1),
        ]:
            with patch(
                "services.google_login.verify_firebase_token",
                return_value={**verify.return_value, **change},
            ):
                self.assertEqual(self.post("google", token="mock").status_code, 401)
        verify.side_effect = ValueError("invalid")
        self.assertEqual(self.post("google", token="mock").status_code, 401)

    def test_v3_job(self):
        jd = "React, Node.js, TypeScript, SQL, Git, Docker, REST APIs and Kubernetes."
        self.assertEqual(len(skills(jd)), 8)
        self.assertNotIn("JavaScript", skills(jd))
        for days in (30, 60, 90):
            r = analyze(SAMPLE, "Full Stack Developer", "", jd, 90, days)
            self.assertEqual(len(r["plan"]), days // 7 * 5)

    def test_checkpoint(self):
        r = self.create()
        path = f"report/{r['id']}/task"
        fields = dict(
            id="4",
            answer=r["plan"][4]["quiz"]["answer"],
            evidence="Verified a healthy container.",
        )
        self.assertEqual(self.post(path, **fields).status_code, 400)
        for i in range(4):
            self.assertEqual(self.post(path, id=str(i)).status_code, 200)
        self.assertEqual(self.post(path, id="4", answer="incorrect").status_code, 400)
        self.assertIn("4", self.post(path, **fields).get_json()["work"]["evidence"])
        self.assertNotIn("4", self.post(path, id="1").get_json()["done"])

    def test_interview_relevance(self):
        r = self.create()

        def attempt(answer):
            return self.post(
                f"report/{r['id']}/practice", index="0", answer=answer
            ).get_json()["work"]["attempts"][0]

        self.assertEqual(
            attempt(
                "I built a project with 50 people and improved the result by 90%. I implemented everything successfully."
            )["score"],
            0,
        )
        self.assertGreater(
            attempt(
                "I built a Docker image with a Dockerfile and ran the container. A port mismatch caused a failure. I fixed the mapping and verified the health check."
            )["score"],
            50,
        )

    def test_report_pdf(self):
        r = self.create()
        path = f"/api/report/{r['id']}/pdf"
        self.assertTrue(self.client.get(path).data.startswith(b"%PDF-"))
        self.assertNotEqual(app.test_client().get(path).status_code, 200)

    def test_followup(self):
        r = self.create()

        def ask(q):
            return self.post(f"report/{r['id']}/chat", question=q).get_json()["chat"][
                -1
            ]["reply"]

        first = ask("Explain Docker")
        second = ask("Give me an example")
        self.assertIn("Docker", second)
        self.assertNotEqual(first, second)

    def test_private(self):
        path = "/api/report/" + str(self.create()["id"])
        c = app.test_client()
        self.assertEqual(c.get(path).status_code, 401)
        register(c, "other")
        for action in ["/chat", "/delete", "/task"]:
            self.assertEqual(c.post(path + action, headers=HEAD).status_code, 404)
        self.assertEqual(c.get(path).status_code, 404)
        self.assertEqual(len(c.get("/api/state").get_json()["history"]), 0)

    def test_login(self):
        self.create()
        self.post("logout")
        email = self._testMethodName + "@example.org"
        self.assertEqual(
            self.post("login", email=email, password="wrongpass").status_code, 401
        )
        self.assertEqual(
            len(
                self.post("login", email=email, password="test-only-99").get_json()[
                    "history"
                ]
            ),
            1,
        )

    def test_file(self):
        with open(ROOT / "docs/sample-resume.pdf", "rb") as pdf:
            res = self.post("upload", role="Data Analyst", resume=(pdf, "sample.pdf"))
        self.assertEqual(res.status_code, 200)
        self.assertIn("React", res.get_json()["found"])

    def test_invalid(self):
        self.assertEqual(
            self.post("upload", text="hi", role="Data Analyst").status_code, 400
        )
        self.assertEqual(
            self.post(
                "upload", resume=(io.BytesIO(b"empty"), "bad.pdf"), role="Data Analyst"
            ).status_code,
            400,
        )
        self.assertEqual(self.client.post("/api/logout").status_code, 403)

    def test_delete(self):
        r = self.create()
        self.assertEqual(
            self.post("report/" + str(r["id"]) + "/delete").get_json()["history"], []
        )

    def test_guest(self):
        anon = app.test_client()
        sample = anon.get("/api/demo").get_json()
        self.assertEqual(sample["coverage"], 73)
        self.assertEqual(sample["jobScore"], 60)
        self.assertEqual(anon.get("/api/report/1").status_code, 401)
        self.assertEqual(
            anon.post("/api/upload", headers=HEAD, data={"text": SAMPLE}).status_code,
            401,
        )
        self.assertIn(
            "0",
            anon.post("/api/demo/task", data=dict(id="0"), headers=HEAD).get_json()[
                "done"
            ],
        )
        self.assertEqual(anon.get("/api/demo").get_json()["done"], {})
        self.assertIn(
            "Teamboard",
            anon.post(
                "/api/demo/chat",
                data=dict(question="Which project is strongest?"),
                headers=HEAD,
            ).get_json()["reply"],
        )
        self.assertEqual(
            anon.post(
                "/api/demo/practice",
                data=dict(index="0", answer="unrelated"),
                headers=HEAD,
            ).get_json()["score"],
            0,
        )

    def test_demo_invalid(self):
        self.assertEqual(self.post("demo/task", id="999").status_code, 400)
        self.assertEqual(
            self.post("demo/practice", index="99", answer="test").status_code, 400
        )
        self.assertEqual(self.post("demo/chat", question="a" * 601).status_code, 400)

    def test_delete_account(self):
        r = self.create()
        self.assertEqual(
            self.post("account/delete", confirm="DELETE", password="wrong").status_code,
            403,
        )
        self.assertEqual(
            self.post(
                "account/delete", confirm="DELETE", password="test-only-99"
            ).status_code,
            200,
        )
        self.assertEqual(
            self.client.get("/api/report/" + str(r["id"])).status_code, 401
        )
        self.assertEqual(
            self.post(
                "login",
                email=self._testMethodName + "@example.org",
                password="test-only-99",
            ).status_code,
            401,
        )

    def test_mentor_review(self):
        r = self.create()
        path = f"report/{r['id']}/"
        self.post(
            path + "practice", index="0", answer="I used Docker to build a container."
        )
        self.assertIn(
            "/100",
            self.post(path + "chat", question="Review my last answer").get_json()[
                "chat"
            ][-1]["reply"],
        )

    def test_oversize_resume(self):
        from types import SimpleNamespace

        oversized = SimpleNamespace(filename="big.pdf", read=lambda: b"a" * (4 * 1024**2 + 1))
        with self.assertRaisesRegex(ValueError, "4 MB"):
            read_resume(oversized)

    def test_assets(self):
        self.assertEqual(self.client.get("/api/health").get_json()["status"], "ok")
        with self.client.get("/") as page:
            self.assertEqual(page.status_code, 200)


if __name__ == "__main__":
    unittest.main()
