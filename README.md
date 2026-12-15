# The Verdict

Overrated or underrated? A small voting website for a Data Engineering course.
Stack: Flask + PostgreSQL + HTML/CSS/vanilla JS. Deploy: Render (web) + Supabase (database).

## Run locally
1. `python -m venv venv` then activate it, then `pip install -r requirements.txt`
2. Copy `.env.example` to `.env` and put your PostgreSQL connection string in `DATABASE_URL`
3. `python init_db.py` (creates the tables and sample data; it deletes existing data)
4. `python app.py` and open http://127.0.0.1:5000

## Deploy on Render
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Environment variable: `DATABASE_URL` (your Supabase connection string)
- Run `python init_db.py` once from your computer with `DATABASE_URL` pointing at Supabase.
