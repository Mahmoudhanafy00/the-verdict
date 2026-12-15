from flask import Blueprint

from db import run
from utils import ok

categories_bp = Blueprint("categories", __name__, url_prefix="/api")


@categories_bp.get("/categories")
def list_categories():
    """GET /api/categories -> every category with how many topics it has."""
    rows = run(
        """
        SELECT c.category_id, c.name, COUNT(t.topic_id) AS topic_count
        FROM categories c
        LEFT JOIN topics t ON t.category_id = c.category_id
        GROUP BY c.category_id
        ORDER BY c.name
        """
    )
    return ok(rows)
