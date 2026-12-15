-- Sample data for The Verdict
INSERT INTO categories (name) VALUES
 ('Movies'), ('Music'), ('Food'), ('Technology'), ('Games'), ('Travel'), ('Lifestyle'), ('Sports');

INSERT INTO topics (title, description, category_id, created_at)
SELECT v.title, v.description, c.category_id, now() - v.hours_ago * interval '1 hour'
FROM (VALUES
 ('Avengers: Endgame', 'The biggest superhero finale ever made, or just a very long goodbye?', 'Movies', 70),
 ('Christopher Nolan films', 'Brilliant puzzles or loud confusion with a great trailer?', 'Movies', 52),
 ('Marvel movies after 2019', 'Is the formula wearing thin?', 'Movies', 20),
 ('Vinyl records', 'Warm sound and real ritual, or an expensive way to own a dust collector?', 'Music', 64),
 ('Taylor Swift', 'Cultural phenomenon or media saturation?', 'Music', 40),
 ('Lo-fi study playlists', 'Perfect focus music or background wallpaper?', 'Music', 9),
 ('Sushi', 'Fresh and precise, or mostly rice with a price tag?', 'Food', 58),
 ('Pineapple on pizza', 'The most argued topping on earth.', 'Food', 30),
 ('Specialty coffee', 'Worth the 6 dollars or just bitter fashion?', 'Food', 15),
 ('Smartwatches', 'Useful health companion or a tiny phone on your wrist?', 'Technology', 46),
 ('Electric scooters', 'The future of city travel or sidewalk chaos?', 'Technology', 26),
 ('AI chatbots', 'Genuinely useful or mostly hype?', 'Technology', 5),
 ('Minecraft', 'Still the best sandbox game, or just nostalgia?', 'Games', 60),
 ('Battle royale games', 'Still fun or a solved genre?', 'Games', 34),
 ('Paris', 'The city of light or a crowded postcard?', 'Travel', 48),
 ('Cruise holidays', 'Relaxing floating hotels or a buffet in a crowd?', 'Travel', 12),
 ('Morning routines', 'Life-changing habit or influencer theatre?', 'Lifestyle', 22),
 ('Standing desks', 'Healthy upgrade or a very expensive shelf?', 'Lifestyle', 7),
 ('Messi at the World Cup', 'Is his legacy complete, or was it overhyped?', 'Sports', 38),
 ('Esports as a sport', 'Real athletes or just gamers with sponsors?', 'Sports', 3)
) AS v(title, description, category, hours_ago)
JOIN categories c ON c.name = v.category;

-- Realistic sample votes: every topic gets a different number of votes and a different split.
INSERT INTO votes (topic_id, voter_token, vote_type)
SELECT t.topic_id,
       'seed-' || lpad(t.topic_id::text, 3, '0') || '-' || lpad(g::text, 4, '0'),
       CASE WHEN random() < (0.20 + ((t.topic_id * 37) % 60) / 100.0)
            THEN 'Overrated' ELSE 'Underrated' END
FROM topics t, generate_series(1, 6 + ((t.topic_id * 7) % 40)) AS g
WHERE t.topic_id <> 20;  -- leave one topic with zero votes to show the empty state
