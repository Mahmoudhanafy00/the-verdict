"""The Verdict - Flask entry point.  Run locally: python app.py   Production: gunicorn app:app"""
from flask import Flask, render_template, request
from werkzeug.exceptions import HTTPException

from routes.categories import categories_bp
from routes.stats import stats_bp
from routes.topics import topics_bp
from utils import fail

app = Flask(__name__)
app.register_blueprint(topics_bp)
app.register_blueprint(categories_bp)
app.register_blueprint(stats_bp)


# ---------- HTML pages (data is loaded by JavaScript through the API) ----------
@app.get("/")
def home():
    return render_template("index.html")


@app.get("/explore")
def explore():
    return render_template("explore.html")


@app.get("/topic/<int:topic_id>")
def topic_page(topic_id):
    return render_template("topic.html", topic_id=topic_id)


@app.get("/submit")
def submit():
    return render_template("submit.html")


@app.get("/stats")
def stats():
    return render_template("stats.html")


@app.get("/health")
def health():
    return {"status": "ok"}


# ---------- Error handling: JSON for /api, a simple page for everything else ----------
def wants_json():
    return request.path.startswith("/api/")


@app.errorhandler(HTTPException)
def http_error(e):
    if wants_json():
        return fail(e.description, e.code)
    return render_template("error.html", code=e.code, message=e.name), e.code


@app.errorhandler(Exception)
def server_error(e):
    app.logger.exception("Unhandled error")
    if wants_json():
        return fail("Server error. Please try again later.", 500)
    return render_template("error.html", code=500, message="Something went wrong"), 500


if __name__ == "__main__":
    app.run(debug=True)
