"""Small helpers shared by all routes."""
from flask import jsonify


def ok(data=None, status=200):
    return jsonify({"ok": True, "data": data}), status


def fail(message, status=400):
    return jsonify({"ok": False, "error": message}), status


# One SQL template used everywhere a topic needs its category and vote counts.
# Only trusted fragments written in our own code are inserted with .format();
# user input always goes through %s parameters.
TOPIC_SQL = """
SELECT t.topic_id, t.title, t.description, t.created_at,
       c.category_id, c.name AS category,
       COUNT(v.vote_id) AS total_votes,
       COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Overrated')  AS overrated_votes,
       COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Underrated') AS underrated_votes
FROM topics t
JOIN categories c ON c.category_id = t.category_id
LEFT JOIN votes v ON v.topic_id = t.topic_id
{where}
GROUP BY t.topic_id, c.category_id
{having}
ORDER BY {order}
LIMIT %s
"""


def topic_sql(where="", having="", order="t.created_at DESC, t.topic_id DESC"):
    return TOPIC_SQL.format(where=where, having=having, order=order)


def with_percentages(row):
    """Adds overrated_pct / underrated_pct and makes created_at JSON friendly."""
    total = row["total_votes"]
    over = round(row["overrated_votes"] * 100 / total) if total else 0
    row["overrated_pct"] = over
    row["underrated_pct"] = (100 - over) if total else 0
    if row.get("created_at"):
        row["created_at"] = row["created_at"].isoformat()
    return row
