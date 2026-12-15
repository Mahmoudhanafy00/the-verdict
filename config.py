"""Reads settings from environment variables. No secrets are written in the code."""
import os

try:
    from dotenv import load_dotenv
    load_dotenv()  # loads a local .env file if it exists (ignored on Render)
except ImportError:
    pass

DATABASE_URL = os.environ.get("DATABASE_URL")
