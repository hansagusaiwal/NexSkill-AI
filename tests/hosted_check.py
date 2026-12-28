"""Integration test for a disposable, empty localhost PostgreSQL database only."""

import os, sys, json, time, secrets
from pathlib import Path
from unittest.mock import patch
import psycopg
from werkzeug.security import generate_password_hash

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
port = int(os.environ["TEST_PG_PORT"])
url = f"postgresql://postgres@127.0.0.1:{port}/postgres"
with psycopg.connect(url, autocommit=True) as conn:
    if conn.execute("SELECT to_regclass('public.users')").fetchone()[0]:
        raise RuntimeError("Test requires an empty local database.")
    conn.execute((ROOT / "docs/schema.sql").read_text())
    conn.execute(
        "INSERT INTO users(name,email,password,goal,minutes) VALUES ('Legacy','old@example.org',%s,'Data Analyst',45)",
        (generate_password_hash("old-credentials"),),
    )
os.environ.update(
    NEXSKILL_SECRET=secrets.token_hex(32),
    DATABASE_URL=url,
    NEXSKILL_PUBLIC_LOGIN="1",
    FIREBASE_WEB_JSON=json.dumps(
        dict(
            projectId="demo-test",
            apiKey="dummy",
            authDomain="demo-test.firebaseapp.com",
            appId="demo",
        )
    ),
)
from app import app

app.testing = True
client = app.test_client()


def post(path, status=200, **data):
    r = client.post("/api/" + path, data=data, headers={"X-NexSkill": "1"})
    assert r.status_code == status, (path, r.status_code, r.data[:200])
    return r.get_json()


def login(email, code=200, provider="password", verified=True, **kwargs):
    claims = dict(
        sub=email,
        iss="https://securetoken.google.com/demo-test",
        aud="demo-test",
        email=email,
        email_verified=verified,
        auth_time=int(time.time()),
        firebase={"sign_in_provider": provider},
    )
    with patch("services.google_login.verify_firebase_token", return_value=claims):
        return post(
            "email" if provider == "password" else "google",
            code,
            token="dummy",
            **kwargs,
        )


assert client.get("/api/health").status_code == 200
assert not client.get("/api/state").get_json()["inviteOnly"]
post("register", 403)
post("login", 403)
login("new@example.org", 401, verified=False)
assert login("old@example.org")["legacyRequired"]
assert login("old@example.org", legacy="incorrect")["legacyRequired"]
assert login("old@example.org", legacy="old-credentials")["user"]["name"] == "Legacy"
post("logout")
login("new@example.org")
r = post(
    "upload",
    role="Full Stack Developer",
    text=(ROOT / "ai-engine/data/sample.txt").read_text(),
    jd="React SQL Docker",
)
path = "report/" + str(r["id"])
post(path + "/task", id="0")
post(path + "/chat", question="What should I do today?")
post(path + "/practice", index="0", answer="Docker failure")
assert client.get("/api/" + path + "/pdf").data.startswith(b"%PDF")
post("logout")
login("b@example.org", provider="google.com")
assert client.get("/api/" + path).status_code == 404
post("logout")
assert len(login("new@example.org")["history"]) == 1
assert client.get("/api/" + path).get_json()["done"]
with patch(
    "services.google_login.identity",
    return_value=("wrong", "wrong@example.org", "Other"),
):
    post("account/delete", 403, token="dummy", confirm="DELETE")
with patch(
    "services.google_login.identity",
    return_value=("new@example.org", "new@example.org", "New"),
), patch("services.google_login.delete_identity") as remove:
    post("account/delete", token="dummy", confirm="DELETE")
    remove.assert_called_once()
with psycopg.connect(url) as conn:
    for table in ("reports", "activity"):
        assert not conn.execute("SELECT 1 FROM " + table).fetchone()
for i in range(11):
    post("email", 400)
post("email", 429)
print("PostgreSQL integration passed with simulated Firebase identities.")
