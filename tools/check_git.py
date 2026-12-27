"""Check the Git index, including unchanged files. Never print matched values."""
import re
import subprocess
from pathlib import PurePosixPath


def git(*args):
    return subprocess.check_output(["git", *args])


bad = []
pattern = re.compile(rb"AIza[\w-]{35}|gh[pousr]_[\w]{30,}|github_pat_[\w]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:postgres(?:ql)?|mongodb(?:\+srv)?)://[^\s/]+:[^\s/]+@|sk-[\w-]{30,}|AKIA[A-Z0-9]{16}")
safe = {"docs/sample-resume.pdf", "ai-engine/data/tasks.csv", "firebase.web.example.json"}
for item in git("ls-files", "-z").split(b"\0"):
    if not item:
        continue
    path = item.decode()
    p = PurePosixPath(path.lower())
    if path not in safe and (
        p.name.startswith(".env") or p.name in {"firebase.web.json", ".npmrc", ".pypirc"}
        or any(s in p.name for s in ("adminsdk", "credentials", "service-account", "serviceaccount", ".sqlite", "private_key"))
        or p.suffix in {".pdf", ".csv", ".docx", ".zip", ".doc", ".db", ".log", ".pem", ".p12", ".key", ".pfx", ".pyc"}
        or set(p.parts) & {".venv", ".vercel", ".nexskill", "node_modules", "venv", "__pycache__", "uploads", "reports"}
    ):
        bad.append(path)
    elif pattern.search(git("show", ":" + path)):
        bad.append(path)
if bad:
    print("STOP. Inspect these staged paths locally. No values shown.")
    print(*bad, sep="\n")
    raise SystemExit(1)
print("No common credential patterns or blocked paths found. Still review the staged files and GitHub alerts.")
