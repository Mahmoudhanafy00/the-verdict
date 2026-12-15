"""Creates the tables and sample data.  Usage:  python init_db.py   (add --no-seed to skip sample data)
WARNING: it drops and recreates the tables, so all existing data is deleted."""
import sys

from db import get_connection


def run_file(cur, path):
    with open(path, encoding="utf-8") as f:
        cur.execute(f.read())


if __name__ == "__main__":
    if input("This DELETES all existing data. Type 'yes' to continue: ").strip().lower() != "yes":
        sys.exit("Cancelled.")
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            run_file(cur, "sql/schema.sql")
            if "--no-seed" not in sys.argv:
                run_file(cur, "sql/seed.sql")
        conn.commit()
        print("Database is ready.")
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()
