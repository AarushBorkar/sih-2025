USE crowdsevak;

INSERT INTO counters (slug, name, current_count, capacity)
VALUES
('main_hall', 'Main Hall', 0, 500),
('outer_grounds', 'Outer Grounds', 0, 2000)
ON DUPLICATE KEY UPDATE slug=slug;