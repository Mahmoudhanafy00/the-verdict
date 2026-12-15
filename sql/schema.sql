-- The Verdict: database schema (PostgreSQL)
DROP TABLE IF EXISTS votes;
DROP TABLE IF EXISTS topics;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    name        VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE topics (
    topic_id    SERIAL PRIMARY KEY,
    title       VARCHAR(150) NOT NULL CHECK (char_length(btrim(title)) >= 3),
    description TEXT,
    category_id INTEGER NOT NULL REFERENCES categories (category_id) ON DELETE RESTRICT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE votes (
    vote_id     SERIAL PRIMARY KEY,
    topic_id    INTEGER NOT NULL REFERENCES topics (topic_id) ON DELETE CASCADE,
    voter_token VARCHAR(64) NOT NULL,
    vote_type   VARCHAR(10) NOT NULL CHECK (vote_type IN ('Overrated', 'Underrated')),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_vote_once_per_topic UNIQUE (topic_id, voter_token)
);

-- Indexes for the columns used in JOIN / WHERE / ORDER BY.
-- (The UNIQUE constraint on votes already creates an index starting with topic_id.)
CREATE INDEX idx_topics_category ON topics (category_id);
CREATE INDEX idx_topics_created  ON topics (created_at DESC);
