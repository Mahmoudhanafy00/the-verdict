"""Topics + voting endpoints."""
import re

import psycopg2.errors
from flask import Blueprint, request

from db import run
from utils import fail, ok, topic_sql, with_percentages

topics_bp = Blueprint("topics", __name__, url_prefix="/api")

VOTE_TYPES = ("Overrated", "Underrated")
TOKEN_RE = re.compile(r"^[A-Za-z0-9-]{16,64}$")
ORDER_BY = {  # whitelist: the user only chooses a key, never raw SQL
    "newest": "t.created_at DESC, t.topic_id DESC",
    "popular": "total_votes DESC, t.created_at DESC",
}


def get_topic_row(topic_id):
    return run(topic_sql(where="WHERE t.topic_id = %s"), (topic_id, 1), fetch="one")


@topics_bp.get("/topics")
def list_topics():
    """GET /api/topics?category=<id>&sort=newest|popular&q=<text>&limit=<n>"""
    category = request.args.get("category", "").strip()
    sort = request.args.get("sort", "newest")
    search = request.args.get("q", "").strip()
    limit = request.args.get("limit", default=50, type=int)
    limit = max(1, min(limit, 100))

    if sort not in ORDER_BY:
        return fail("sort must be 'newest' or 'popular'.")

    where, params = [], []
    if category:
        if not category.isdigit():
            return fail("category must be a category id.")
        where.append("t.category_id = %s")
        params.append(int(category))
    if search:
        escaped = search.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        where.append("t.title ILIKE %s")
        params.append(f"%{escaped}%")

    where_sql = ("WHERE " + " AND ".join(where)) if where else ""
    rows = run(topic_sql(where=where_sql, order=ORDER_BY[sort]), params + [limit])
    return ok([with_percentages(r) for r in rows])


@topics_bp.get("/topics/<int:topic_id>")
def topic_detail(topic_id):
    """GET /api/topics/<id>?voter_token=<token>  (token is optional: adds my_vote)"""
    row = get_topic_row(topic_id)
    if row is None:
        return fail("Topic not found.", 404)
    topic = with_percentages(row)

    token = request.args.get("voter_token", "").strip()
    topic["my_vote"] = None
    if TOKEN_RE.match(token):
        mine = run(
            "SELECT vote_type FROM votes WHERE topic_id = %s AND voter_token = %s",
            (topic_id, token),
            fetch="one",
        )
        topic["my_vote"] = mine["vote_type"] if mine else None
    return ok(topic)


@topics_bp.post("/topics")
def create_topic():
    """POST /api/topics  body: {title, description?, category_id}"""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return fail("Request body must be JSON.")

    title = str(data.get("title", "")).strip()
    description = str(data.get("description") or "").strip()
    category_id = data.get("category_id")

    if not 3 <= len(title) <= 150:
        return fail("Title must be between 3 and 150 characters.")
    if len(description) > 1000:
        return fail("Description must be 1000 characters or fewer.")
    try:
        category_id = int(category_id)
    except (TypeError, ValueError):
        return fail("Please choose a category.")

    exists = run("SELECT 1 FROM categories WHERE category_id = %s", (category_id,), fetch="one")
    if exists is None:
        return fail("Category does not exist.")

    created = run(
        "INSERT INTO topics (title, description, category_id) VALUES (%s, %s, %s) RETURNING topic_id",
        (title, description or None, category_id),
        fetch="one",
        commit=True,
    )
    return ok(with_percentages(get_topic_row(created["topic_id"])), 201)


@topics_bp.post("/topics/<int:topic_id>/vote")
def vote(topic_id):
    """POST /api/topics/<id>/vote  body: {voter_token, vote_type}"""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return fail("Request body must be JSON.")

    token = str(data.get("voter_token", "")).strip()
    vote_type = data.get("vote_type")

    if not TOKEN_RE.match(token):
        return fail("Invalid voter_token.")
    if vote_type not in VOTE_TYPES:
        return fail("vote_type must be 'Overrated' or 'Underrated'.")
    if get_topic_row(topic_id) is None:
        return fail("Topic not found.", 404)

    try:
        run(
            "INSERT INTO votes (topic_id, voter_token, vote_type) VALUES (%s, %s, %s)",
            (topic_id, token, vote_type),
            fetch=None,
            commit=True,
        )
    except psycopg2.errors.UniqueViolation:
        # The UNIQUE (topic_id, voter_token) constraint in the database stopped the duplicate.
        return fail("You already voted on this topic.", 409)
    except psycopg2.errors.ForeignKeyViolation:
        return fail("Topic not found.", 404)

    topic = with_percentages(get_topic_row(topic_id))
    topic["my_vote"] = vote_type
    return ok(topic, 201)
