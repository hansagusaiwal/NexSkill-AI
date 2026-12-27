"""One pooled Neon connection per request. Close it at Flask teardown."""
import os
import psycopg
from psycopg.rows import dict_row


class Database:
    def __init__(self):
        self.conn = psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row,
                                    connect_timeout=10, autocommit=True, prepare_threshold=None)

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
