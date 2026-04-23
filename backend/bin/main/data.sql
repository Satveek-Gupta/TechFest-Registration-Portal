INSERT INTO events (id, name, slug, type, description, venue, event_date, max_xp, status) VALUES 
(1, 'Hackathon 2026', 'hackathon', 'TEAM', '24-hour coding challenge', 'Main Lab', '2026-04-10 09:00:00', 500, 'UPCOMING')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO events (id, name, slug, type, description, venue, event_date, max_xp, status) VALUES 
(2, 'Tech Quiz', 'tech-quiz', 'INDIVIDUAL', 'Test your CS knowledge', 'Hall A', '2026-04-11 10:00:00', 100, 'UPCOMING')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO events (id, name, slug, type, description, venue, event_date, max_xp, status) VALUES 
(3, 'Capture The Flag', 'ctf', 'TEAM', 'Cybersecurity competition', 'Lab 2', '2026-04-11 14:00:00', 300, 'UPCOMING')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO events (id, name, slug, type, description, venue, event_date, max_xp, status) VALUES 
(4, 'Web Dev Showdown', 'web-dev', 'INDIVIDUAL', 'Build a website in 4 hours', 'Lab 3', '2026-04-12 09:00:00', 200, 'UPCOMING')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO events (id, name, slug, type, description, venue, event_date, max_xp, status) VALUES 
(5, 'Robo Wars', 'robo-wars', 'TEAM', 'Robot fighting competition', 'Ground', '2026-04-12 14:00:00', 400, 'UPCOMING')
ON DUPLICATE KEY UPDATE name=VALUES(name);
