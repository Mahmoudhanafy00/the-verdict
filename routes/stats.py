"""Statistics + trending endpoints."""
from flask import Blueprint

from db import run
from utils import ok, topic_sql, with_percentages

stats_bp = Blueprint("stats", __name__, url_prefix="/api")

POPULAR_ORDER = "total_votes DESC, t.created_at DESC"
# "Most divided" = topics whose Overrated / Underrated split is closest to 50/50.
DIVIDED_ORDER = (
    "ABS(COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Overrated') "
    "- COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Underrated'))::numeric "
    "/ COUNT(v.vote_id) ASC, COUNT(v.vote_id) DESC"
)


@stats_bp.get("/trending")
def trending():
    """GET /api/trending -> topics with the most votes."""
    rows = run(topic_sql(having="HAVING COUNT(v.vote_id) > 0", order=POPULAR_ORDER), (6,))
    return ok([with_percentages(r) for r in rows])


@stats_bp.get("/statistics")
def statistics():
    """GET /api/statistics -> totals + aggregated lists."""
    totals = run(
        """
        SELECT (SELECT COUNT(*) FROM topics)     AS total_topics,
               (SELECT COUNT(*) FROM votes)      AS total_votes,
               (SELECT COUNT(*) FROM categories) AS total_categories,
               (SELECT COUNT(*) FROM votes WHERE vote_type = 'Overrated')  AS overrated_votes,
               (SELECT COUNT(*) FROM votes WHERE vote_type = 'Underrated') AS underrated_votes
        """,
        fetch="one",
    )
    most_popular = run(topic_sql(having="HAVING COUNT(v.vote_id) > 0", order=POPULAR_ORDER), (5,))
    most_divided = run(topic_sql(having="HAVING COUNT(v.vote_id) >= 5", order=DIVIDED_ORDER), (5,))

    by_category = run(
        """
        SELECT c.name AS category,
               COUNT(DISTINCT t.topic_id) AS topics,
               COUNT(v.vote_id) AS total_votes,
               COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Overrated')  AS overrated_votes,
               COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Underrated') AS underrated_votes
        FROM categories c
        JOIN topics t ON t.category_id = c.category_id
        JOIN votes v  ON v.topic_id = t.topic_id
        GROUP BY c.category_id
        HAVING COUNT(v.vote_id) > 0
        ORDER BY total_votes DESC
        """
    )

    return ok(
        {
            "totals": with_percentages(dict(totals)),
            "most_popular": [with_percentages(r) for r in most_popular],
            "most_divided": [with_percentages(r) for r in most_divided],
            "by_category": [with_percentages(r) for r in by_category],
        }
    )
