"""Single origin for the React build, local analysis and per-user SQLite records."""

import os, json, secrets, sqlite3, re, hmac
from pathlib import Path
from datetime import datetime, timedelta
from services.demo import workspace
from flask import Flask, request, session, abort, g, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.exceptions import HTTPException
from services import google_login
from services.analysis import analyze, read_resume
from services.catalog import ROLES
from services.mentor import respond
from services.interview import questions, evaluate

ROOT = Path(__file__).resolve().parent
HOSTED = os.getenv("NEXSKILL_HOSTED") == "1" or os.getenv("VERCEL") == "1"
PUBLIC_LOGIN = HOSTED and os.getenv("NEXSKILL_PUBLIC_LOGIN") == "1"
INVITE_ONLY = HOSTED and not PUBLIC_LOGIN
ALLOWED = {
    v.strip().lower() for v in os.getenv("ALLOWED_EMAILS", "").split(",") if v.strip()
}
if HOSTED:
    from services.cloud import Database, limit_auth
app = Flask(__name__, static_folder=str(ROOT.parent / "public"), static_url_path="")
app.config.update(
    SECRET_KEY=os.getenv("NEXSKILL_SECRET") if HOSTED else secrets.token_hex(32),
    MAX_CONTENT_LENGTH=6 * 1024**2,
    SESSION_COOKIE_NAME="nexskill_v31" if HOSTED else "nexskill_session",
    PERMANENT_SESSION_LIFETIME=timedelta(minutes=60) if HOSTED else timedelta(days=1),
    SESSION_REFRESH_EACH_REQUEST=False,
    SESSION_COOKIE_SAMESITE="Strict",
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SECURE=HOSTED or os.getenv("HTTPS_ONLY") == "1",
)
if not HOSTED:
    HOME = Path(os.getenv("NEXSKILL_HOME", str(Path.home() / ".nexskill")))
    HOME.mkdir(exist_ok=True, parents=True)
    DB = HOME / "workspace.sqlite3"
    with sqlite3.connect(DB) as conn:
        conn.executescript("""
        CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,password TEXT,goal TEXT,minutes INTEGER);
        CREATE TABLE IF NOT EXISTS identities(project TEXT, uid TEXT, owner INTEGER UNIQUE, PRIMARY KEY(project,uid));
        CREATE TABLE IF NOT EXISTS activity(report_id INTEGER PRIMARY KEY,payload TEXT);
        CREATE TABLE IF NOT EXISTS reports(
        id INTEGER PRIMARY KEY AUTOINCREMENT,owner INTEGER,created TEXT,body TEXT,
        done TEXT DEFAULT '{}', chat TEXT DEFAULT '[]');
        """)
    conn.close()


def db():
    if "db" not in g:
        if HOSTED:
            g.db = Database()
        else:
            g.db = sqlite3.connect(DB)
            g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close(_):
    if "db" in g:
        g.db.close()


def local_binding(uid):
    # Existing SQLite databases can reuse deleted row IDs.
    row = db().execute("SELECT password FROM users WHERE id=?", (uid,)).fetchone()
    if not row:
        return None
    return hmac.digest(
        app.secret_key.encode(), row["password"].encode(), "sha256"
    ).hex()


@app.before_request
def guard():
    if not HOSTED and session.get("uid") and request.path.startswith("/api/"):
        binding = local_binding(session["uid"])
        if not binding or session.get("binding") != binding:
            session.clear()
    if request.method != "GET" and request.headers.get("X-NexSkill") != "1":
        abort(403)
    if HOSTED and request.path.startswith("/api/"):
        if (
            session.get("uid")
            and request.path != "/api/logout"
            and not db()
            .execute("SELECT id FROM users WHERE id=?", (session["uid"],))
            .fetchone()
        ):
            session.clear()
        if not (
            len(app.secret_key or "") >= 32
            and (PUBLIC_LOGIN or ALLOWED)
            and google_login.config()
            and os.getenv("DATABASE_URL")
        ):
            abort(503, "Check production configuration and redeploy.")
        if request.path in ("/api/login", "/api/register"):
            abort(403, "Use verified Firebase sign-in.")
        if INVITE_ONLY and (
            session.get("email") not in ALLOWED or session.get("method") != "google.com"
        ):
            session.clear()
        if request.method == "POST" and request.path in (
            "/api/google",
            "/api/email",
            "/api/account/delete",
        ):
            limit_auth(db(), app.secret_key)
    if request.path in (
        "/api/demo",
        "/api/demo/chat",
        "/api/demo/practice",
        "/api/demo/task",
    ):
        if request.content_length and request.content_length > 24000:
            abort(413)
        if HOSTED and request.method == "POST":
            limit_auth(db(), app.secret_key, "demo", 90)
        return
    if request.path.startswith("/api/") and request.path not in [
        "/api/google",
        "/api/email",
        "/api/login",
        "/api/register",
        "/api/health",
        "/api/state",
    ]:
        if not session.get("uid"):
            abort(401)
        if HOSTED and request.method == "POST":
            if request.path == "/api/upload":
                limit_auth(db(), app.secret_key, "uploads", 10)
            else:
                limit_auth(db(), app.secret_key, "workspace", 120)


@app.after_request
def headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Cache-Control"] = "no-store"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
    )
    cfg = google_login.config()
    if cfg:
        response.headers["Content-Security-Policy"] += (
            "; script-src 'self' https://apis.google.com https://www.gstatic.com; "
            "connect-src 'self' https://*.googleapis.com https://www.gstatic.com https://"
            + cfg["authDomain"]
            + "; frame-src https://"
            + cfg["authDomain"]
            + " https://accounts.google.com"
        )
    return response


@app.errorhandler(HTTPException)
def error(e):
    return jsonify(error=e.description), e.code


@app.errorhandler(ValueError)
def invalid(e):
    return jsonify(error=str(e)), 400


@app.get("/")
def index():
    return app.send_static_file("index.html")


@app.get("/api/health")
def health():
    if HOSTED:
        db().execute("SELECT id FROM users LIMIT 0")
    return dict(status="ok", engine="hosted" if HOSTED else "local")


def field(name, limit, required=True):
    s = request.form.get(name, "").strip()
    if len(s) > limit or (required and not s):
        abort(400, "Check " + name + " and try again.")
    return s


def profile():
    name = field("name", 50)
    role = field("goal", 60)
    minutes = field("minutes", 3)
    if role not in ROLES or minutes not in ("45", "90", "135", "180"):
        abort(400)
    return name, role, int(minutes)


@app.post("/api/register")
@app.post("/api/login")
def login():
    email = field("email", 180).lower()
    password = request.form.get("password", "")
    if (
        not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email)
        or not 8 <= len(password) <= 200
    ):
        abort(400, "Enter a valid email and a password of 8–200 characters.")
    if request.path.endswith("register"):
        name, role, minutes = profile()
        password_hash = generate_password_hash(password)
        with db():
            created = (
                db()
                .execute(
                    "INSERT INTO users(name,email,password,goal,minutes) VALUES(?,?,?,?,?) "
                    "ON CONFLICT(email) DO NOTHING RETURNING id",
                    (name, email, password_hash, role, minutes),
                )
                .fetchone()
            )
            if not created:
                abort(
                    409,
                    "This account already exists. Sign in with your original method.",
                )
        session.clear()
        session["uid"] = created["id"]
        session["binding"] = local_binding(created["id"])
        return state()
    user = db().execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
    if not user or not check_password_hash(user["password"], password):
        abort(401, "Incorrect email or password.")
    session.clear()
    session["uid"] = user["id"]
    session["binding"] = local_binding(user["id"])
    return state()


@app.post("/api/email")
@app.post("/api/google")
def google():
    provider = "password" if request.path == "/api/email" else "google.com"
    if provider == "password" and not PUBLIC_LOGIN:
        abort(403, "Email sign-in is disabled here.")
    cfg = google_login.config()
    if not cfg:
        abort(503, "Configure firebase.web.json before using Google.")
    project = cfg["projectId"]
    uid, email, name = google_login.identity(field("token", 16000), project, provider)
    if INVITE_ONLY and email not in ALLOWED:
        abort(403, "This demo requires an invited Google account.")
    link = request.form.get("link") == "yes"
    if link and not session.get("uid"):
        abort(401)
    connection = db()
    with connection:
        if HOSTED:
            connection.execute("SELECT pg_advisory_xact_lock(hashtext(?))", (email,))
        else:
            connection.execute("BEGIN IMMEDIATE")
        saved = connection.execute(
            "SELECT owner FROM identities WHERE project=? AND uid=?", (project, uid)
        ).fetchone()
        if saved:
            owner = saved["owner"]
            if link and owner != session["uid"]:
                abort(409, "That Google identity belongs to another workspace.")
        else:
            existing = connection.execute(
                "SELECT id FROM users WHERE email=?", (email,)
            ).fetchone()
            if link:
                if not existing or existing["id"] != session["uid"]:
                    abort(409, "Select the Google account matching your local email.")
                owner = session["uid"]
                if connection.execute(
                    "SELECT 1 FROM identities WHERE owner=?", (owner,)
                ).fetchone():
                    abort(409, "This workspace already has a Google identity.")
            elif existing and HOSTED:
                # A verified mailbox alone cannot claim a 3.0 workspace.
                owner = existing["id"]
                if connection.execute(
                    "SELECT 1 FROM identities WHERE owner=?", (owner,)
                ).fetchone():
                    abort(
                        409,
                        "This email is already connected to another Firebase identity. Use your original sign-in method.",
                    )
                old = request.form.get("legacy", "")
                stored = connection.execute(
                    "SELECT password FROM users WHERE id=?", (owner,)
                ).fetchone()["password"]
                if not old or len(old) > 200 or not check_password_hash(stored, old):
                    return dict(legacyRequired=True)
                connection.execute(
                    "UPDATE users SET password=? WHERE id=?", ("firebase-only", owner)
                )
            elif existing:
                abort(
                    409,
                    "Sign in with your existing password first. Then choose Link Google account in Settings.",
                )
            else:
                owner = connection.execute(
                    "INSERT INTO users(name,email,password,goal,minutes) VALUES(?,?,?,?,?) RETURNING id",
                    (
                        name,
                        email,
                        (
                            "firebase-only"
                            if HOSTED
                            else generate_password_hash(secrets.token_urlsafe(48))
                        ),
                        next(iter(ROLES)),
                        45,
                    ),
                ).fetchone()["id"]
            connection.execute(
                "INSERT INTO identities VALUES(?,?,?)", (project, uid, owner)
            )
    session.clear()
    session["uid"] = owner
    if not HOSTED:
        session["binding"] = local_binding(owner)
    session["email"] = email
    session["method"] = provider
    session.permanent = HOSTED
    return state()


@app.post("/api/account/delete")
def remove_account():
    if field("confirm", 10) != "DELETE":
        abort(400, "Type DELETE to confirm.")
    owner = session["uid"]
    conn = db()
    with conn:
        row = conn.execute(
            "SELECT email,password FROM users WHERE id=?", (owner,)
        ).fetchone()
        if not row:
            abort(401)
        if session.get("method") in ("google.com", "password"):
            cfg = google_login.config()
            if not cfg:
                abort(503)
            token = field("token", 16000)
            uid, email, _ = google_login.identity(
                token, cfg["projectId"], session["method"]
            )
            linked = conn.execute(
                "SELECT owner FROM identities WHERE project=? AND uid=?",
                (cfg["projectId"], uid),
            ).fetchone()
            if not linked or linked["owner"] != owner:
                abort(403, "Use the same sign-in account.")
            if HOSTED:
                google_login.delete_identity(token, cfg["apiKey"])
        elif HOSTED or not check_password_hash(
            row["password"], request.form.get("password", "")
        ):
            abort(403, "Check your password.")
        conn.execute(
            "DELETE FROM activity WHERE report_id IN (SELECT id FROM reports WHERE owner=?)",
            (owner,),
        )
        conn.execute("DELETE FROM reports WHERE owner=?", (owner,))
        conn.execute("DELETE FROM identities WHERE owner=?", (owner,))
        conn.execute("DELETE FROM users WHERE id=?", (owner,))
    session.clear()
    return state()


@app.post("/api/logout")
def logout():
    session.clear()
    return state()


@app.post("/api/profile")
def save_profile():
    with db():
        db().execute(
            "UPDATE users SET name=?,goal=?,minutes=? WHERE id=?",
            (*profile(), session["uid"]),
        )
    return state()


@app.get("/api/state")
def state():
    uid = session.get("uid")
    user = uid and (
        db()
        .execute("SELECT name,email,goal,minutes FROM users WHERE id=?", (uid,))
        .fetchone()
    )
    if not user:
        return dict(
            hosted=HOSTED,
            inviteOnly=INVITE_ONLY,
            roles=list(ROLES),
            user=None,
            firebase=google_login.config(),
        )
    history_query = """SELECT id,created,body::json->>'role' AS role,
    (body::json->>'coverage')::int AS coverage,body::json->>'company' AS company
    FROM reports WHERE owner=? ORDER BY id DESC"""
    history = [
        dict(row)
        for row in db().execute(
            (
                history_query
                if HOSTED
                else """SELECT id,created,json_extract(body,'$.role') role,
      json_extract(body,'$.coverage') coverage,json_extract(body,'$.company') company FROM reports WHERE owner=? ORDER BY id DESC"""
            ),
            (uid,),
        )
    ]
    linked = bool(
        db().execute("SELECT 1 FROM identities WHERE owner=?", (uid,)).fetchone()
    )
    return dict(
        hosted=HOSTED,
        inviteOnly=INVITE_ONLY,
        roles=list(ROLES),
        user=dict(user),
        history=history,
        linked=linked,
        method=session.get("method", "local"),
        firebase=google_login.config(),
    )


def report_row(i):
    row = (
        db()
        .execute("SELECT * FROM reports WHERE owner=? AND id=?", (session["uid"], i))
        .fetchone()
    )
    if not row:
        abort(404, "Report unavailable.")
    return row


@app.get("/api/report/<int:i>")
def report(i):
    row = report_row(i)
    body = json.loads(row["body"])
    saved = (
        db().execute("SELECT payload FROM activity WHERE report_id=?", (i,)).fetchone()
    )
    work = (
        json.loads(saved["payload"])
        if saved
        else dict(attempts=[], evidence={}, revisions={})
    )
    return dict(
        **body,
        work=work,
        cards=questions(body),
        id=i,
        created=row["created"],
        chat=json.loads(row["chat"]),
        done=json.loads(row["done"]),
    )


@app.get("/api/report/<int:i>/pdf")
def export(i):
    from services.pdf import generate

    return (
        generate(report(i)),
        200,
        {
            "Content-Type": "application/pdf",
            "Content-Disposition": f'attachment; filename="NexSkill-{i}.pdf"',
        },
    )


@app.post("/api/upload")
def upload():
    file = request.files.get("resume")
    text = field("text", 60000, False)
    if file and text:
        abort(400, "Choose either a file or pasted text.")
    if file and HOSTED and request.content_length and request.content_length > 4200000:
        abort(413, "Use a file under 4 MB.")
    if file:
        text = read_resume(file)
    role = field("role", 60)
    minutes = (
        db()
        .execute("SELECT minutes FROM users WHERE id=?", (session["uid"],))
        .fetchone()["minutes"]
    )
    data = analyze(
        text,
        role,
        field("company", 90, False),
        field("jd", 20000, False),
        minutes,
        int(field("days", 2, False) or "60"),
    )
    with db():
        i = (
            db()
            .execute(
                "INSERT INTO reports(owner,created,body) VALUES(?,?,?) RETURNING id",
                (
                    session["uid"],
                    datetime.now().isoformat(timespec="seconds"),
                    json.dumps(data),
                ),
            )
            .fetchone()["id"]
        )
    return report(i)


@app.post("/api/report/<int:i>/delete")
def delete(i):
    report_row(i)
    with db():
        db().execute("DELETE FROM activity WHERE report_id=?", (i,))
        db().execute("DELETE FROM reports WHERE owner=? AND id=?", (session["uid"], i))
    return state()


@app.post("/api/report/<int:i>/task")
def task(i):
    r = report(i)
    apply_task(r)
    save_work(i, r["work"])
    with db():
        db().execute(
            "UPDATE reports SET done=? WHERE id=? AND owner=?",
            (json.dumps(r["done"]), i, session["uid"]),
        )
    return report(i)


def apply_task(r):
    key = field("id", 3)
    if key not in [str(t["id"]) for t in r["plan"]]:
        abort(400)
    item = r["plan"][int(key)]
    work = r["work"]
    if key not in r["done"] and item.get("quiz"):
        week = [t for t in r["plan"] if t["week"] == item["week"] and not t.get("quiz")]
        if any(str(t["id"]) not in r["done"] for t in week):
            abort(400, "Complete this week’s practice tasks before the checkpoint.")
        if field("answer", 300) != item["quiz"]["answer"]:
            work["revisions"][key] = item["topic"]
            if r["id"] != "demo":
                save_work(r["id"], work)
            abort(400, "Review the first lesson of this week and retry the checkpoint.")
        note = field("evidence", 500)
        if len(note) < 12:
            abort(400, "Describe the result in at least 12 characters.")
        work["evidence"][key] = note
        work["revisions"].pop(key, None)
    if key in r["done"]:
        for other in r["plan"]:
            if other["week"] == item["week"] and other.get("quiz"):
                r["done"].pop(str(other["id"]), None)
                work["evidence"].pop(str(other["id"]), None)
        r["done"].pop(key, None)

    else:
        r["done"][key] = datetime.now().date().isoformat()


@app.get("/api/demo")
def demo():
    return workspace()


@app.post("/api/demo/<action>")
def demo_action(action):
    r = workspace()
    ids = {str(t["id"]) for t in r["plan"]}
    r["done"] = {
        key: datetime.now().date().isoformat()
        for key in field("completed", 300, False).split(",")
        if key in ids
    }
    if action == "task":
        apply_task(r)
        return dict(done=r["done"], evidence=r["work"]["evidence"])
    if action == "practice":
        idx = int(field("index", 3))
        if not 0 <= idx < len(r["cards"]):
            abort(400)
        return evaluate(r["cards"][idx], field("answer", 3000))
    if action != "chat":
        abort(404)
    intents = request.form.getlist("intent")[-5:]
    r["chat"] = [dict(intent=t[:110]) for t in intents]
    intent, reply = respond(
        r, field("question", 600), r["done"], intents[-1] if intents else ""
    )
    return dict(intent=intent, reply=reply)


def save_work(i, work):
    with db():
        db().execute(
            "INSERT INTO activity(report_id,payload) VALUES(?,?) ON CONFLICT(report_id) DO UPDATE SET payload=excluded.payload",
            (i, json.dumps(work)),
        )


@app.post("/api/report/<int:i>/practice")
def practice(i):
    r = report(i)
    index = int(field("index", 3))
    if not 0 <= index < len(r["cards"]):
        abort(400)
    answer = field("answer", 3000)
    card = r["cards"][index]
    result = evaluate(card, answer)
    work = r["work"]
    work["attempts"] = [
        dict(
            index=index,
            answer=answer,
            created=datetime.now().isoformat(timespec="seconds"),
            **result,
        ),
        *work["attempts"],
    ][:30]
    save_work(i, work)
    return report(i)


@app.post("/api/report/<int:i>/chat")
def chat(i):
    r = report(i)
    q = field("question", 600)
    turns = r["chat"]
    intent, reply = respond(r, q, r["done"], turns[-1]["intent"] if turns else "")
    turns.append(dict(question=q, reply=reply, intent=intent))
    with db():
        db().execute(
            "UPDATE reports SET chat=? WHERE id=? AND owner=?",
            (json.dumps(turns[-50:]), i, session["uid"]),
        )
    return report(i)


if __name__ == "__main__":
    from waitress import serve

    port = int(os.getenv("PORT", "5050"))
    print(f"Open http://localhost:{port}   -   Ctrl+C to stop", flush=True)
    serve(
        app,
        host=os.getenv("NEXSKILL_HOST", "127.0.0.1"),
        port=port,
        max_request_body_size=7 * 1024**2,
    )
