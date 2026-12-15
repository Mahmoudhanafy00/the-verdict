"""Database access. Every query goes through run() and always uses %s parameters."""
import psycopg2
import psycopg2.extras

from config import DATABASE_URL


def get_connection():
    if not DATABASE_URL:
        raise RuntimeError("DATABASE_URL environment variable is not set.")
    return psycopg2.connect(DATABASE_URL, cursor_factory=psycopg2.extras.RealDictCursor)


def run(sql, params=None, fetch="all", commit=False):
    """Run one SQL statement.
    fetch: "all" -> list of rows, "one" -> a single row (or None), None -> nothing.
    commit: True for INSERT / UPDATE / DELETE.
    """
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute(sql, params)
            result = None
            if fetch == "all":
                result = cur.fetchall()
            elif fetch == "one":
                result = cur.fetchone()
            if commit:
                conn.commit()
            return result
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()
