-- Example queries for the presentation (all of them run against the project schema)

-- 1. JOIN: every topic with its category name
SELECT t.title, c.name AS category
FROM topics t
JOIN categories c ON c.category_id = t.category_id;

-- 2. LEFT JOIN + GROUP BY + COUNT: votes per topic (topics with zero votes still appear)
SELECT t.title, COUNT(v.vote_id) AS total_votes
FROM topics t
LEFT JOIN votes v ON v.topic_id = t.topic_id
GROUP BY t.topic_id
ORDER BY total_votes DESC;

-- 3. HAVING: only topics with at least 20 votes
SELECT t.title, COUNT(v.vote_id) AS total_votes
FROM topics t
JOIN votes v ON v.topic_id = t.topic_id
GROUP BY t.topic_id
HAVING COUNT(v.vote_id) >= 20
ORDER BY total_votes DESC;

-- 4. Aggregate with a condition: Overrated percentage per category
SELECT c.name,
       COUNT(v.vote_id) AS total_votes,
       ROUND(100.0 * COUNT(v.vote_id) FILTER (WHERE v.vote_type = 'Overrated') / COUNT(v.vote_id), 1) AS overrated_pct
FROM categories c
JOIN topics t ON t.category_id = c.category_id
JOIN votes  v ON v.topic_id = t.topic_id
GROUP BY c.category_id
ORDER BY overrated_pct DESC;

-- 5. Filtering + sorting: newest topics in one category
SELECT title, created_at FROM topics
WHERE category_id = 1
ORDER BY created_at DESC
LIMIT 5;

-- 6. CRUD: Create / Read / Update / Delete
INSERT INTO topics (title, description, category_id) VALUES ('Test topic', 'Just testing', 1);
SELECT * FROM topics WHERE title = 'Test topic';
UPDATE topics SET description = 'Updated text' WHERE title = 'Test topic';
DELETE FROM topics WHERE title = 'Test topic';

-- 7. The constraint in action: running this twice fails the second time
-- INSERT INTO votes (topic_id, voter_token, vote_type) VALUES (1, 'demo-token-1234567890', 'Overrated');
