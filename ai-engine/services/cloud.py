"""One pooled Neon connection per request. Close it at Flask teardown."""

import os
import hmac
from flask import request, abort
import psycopg
from psycopg.rows import dict_row


class Database:
    def __init__(self):
        self.conn = psycopg.connect(
            os.environ["DATABASE_URL"],
            row_factory=dict_row,
            connect_timeout=10,
            autocommit=True,
            prepare_threshold=None,
        )

    def execute(self, query, values=()):
        return self.conn.execute(query.replace("?", "%s"), values)

    def __enter__(self):
        self.transaction = self.conn.transaction()
        self.transaction.__enter__()
        return self

    def __exit__(self, *args):
        return self.transaction.__exit__(*args)

    def close(self):
        self.conn.close()


def limit_auth(database, secret, scope="login", maximum=20):
    """Share short-lived attempt counts across Vercel workers."""
    address = request.headers.get("X-Real-IP") or request.remote_addr or "unknown"
    key = hmac.digest(secret.encode(), (scope + ":" + address).encode(), "sha256").hex()
    with database:
        if not database.execute(
            "SELECT to_regclass('public.nexskill_login_limits') AS present"
        ).fetchone()["present"]:
            database.execute("SELECT pg_advisory_xact_lock(17291724)")
            database.execute("""
                CREATE TABLE IF NOT EXISTS public.nexskill_login_limits (
                    bucket TEXT PRIMARY KEY, hits INTEGER, expires TIMESTAMPTZ
                )
            """)
        database.execute(
            "DELETE FROM public.nexskill_login_limits WHERE expires <= now()"
        )
        hits = database.execute(
            """
            INSERT INTO public.nexskill_login_limits AS limits (bucket, hits, expires)
            VALUES (?, 1, now() + interval '5 minutes')
            ON CONFLICT (bucket) DO UPDATE SET hits = limits.hits + 1
            RETURNING hits
        """,
            (key,),
        ).fetchone()["hits"]
    if hits > maximum:
        abort(429, "Too many requests. Wait five minutes and try again.")
