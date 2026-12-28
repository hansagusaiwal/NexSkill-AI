"""Only the public Firebase web configuration is used here."""

import json, os
import re
import time
from pathlib import Path

from flask import abort
from google.auth.exceptions import GoogleAuthError
from google.auth.transport.requests import Request
from google.oauth2.id_token import verify_firebase_token


def config():
    path = Path(__file__).resolve().parents[2] / "firebase.web.json"
    env = os.environ.get("FIREBASE_WEB_JSON")
    if not env and not path.exists():
        return None
    try:
        raw = json.loads(env or path.read_text(encoding="utf-8-sig"))
        public = {
            k: raw[k].strip() for k in ("apiKey", "projectId", "appId", "authDomain")
        }
    except (KeyError, AttributeError, ValueError):
        return None
    project = public["projectId"]
    if not all(public.values()) or not re.fullmatch(
        r"[a-z][a-z0-9-]{4,28}[a-z0-9]", project
    ):
        return None
    if public["authDomain"] != project + ".firebaseapp.com":
        return None
    return public


def identity(token, project, provider="google.com"):
    # Verify with Google's Firebase certificates, including expiry and audience.
    try:
        claims = verify_firebase_token(
            token, Request(), audience=project, clock_skew_in_seconds=5
        )
    except (ValueError, TypeError, KeyError, GoogleAuthError):
        abort(401, "Firebase verification failed. Check your project and try again.")
    uid = claims.get("sub")
    if not (
        claims.get("iss") == "https://securetoken.google.com/" + project
        and claims.get("aud") == project
        and isinstance(uid, str)
        and 0 < len(uid) <= 128
        and claims.get("email_verified") is True
        and claims.get("firebase", {}).get("sign_in_provider") == provider
        and 0 < claims.get("auth_time", 0) <= time.time() + 30
        and time.time() - claims["auth_time"] < 600
    ):
        abort(401, "Please sign in again with a verified account.")
    email = claims.get("email", "").strip().lower()
    if not email or len(email) > 180:
        abort(401, "Verified email unavailable.")
    name = str(claims.get("name") or email.split("@")[0]).strip()[:50]
    return uid, email, name


def delete_identity(token, key):
    """Firebase requires a freshly authenticated ID token for account deletion."""
    import requests

    try:
        result = requests.post(
            "https://identitytoolkit.googleapis.com/v1/accounts:delete",
            params={"key": key},
            json={"idToken": token},
            timeout=8,
        )
    except requests.RequestException:
        abort(503, "Firebase is unreachable. Please try again later.")
    if not result.ok:
        abort(409, "Sign in again before deleting your account.")
