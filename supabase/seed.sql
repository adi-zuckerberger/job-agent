-- Insert example jobs
INSERT INTO jobs (title, company, url, location, source, published_at)
VALUES
('Senior Software Engineer', 'Tech Corp', 'https://example.com/jobs/1', 'Remote', 'Greenhouse', NOW() - INTERVAL '1 day'),
('Frontend Developer', 'Startup Inc', 'https://example.com/jobs/2', 'New York, NY', 'Lever', NOW() - INTERVAL '2 days')
ON CONFLICT (url) DO NOTHING;
