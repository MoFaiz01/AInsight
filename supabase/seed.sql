-- Insert demo user (this will be created via auth, but for seeding we need a reference)
-- Note: In production, users are created via Supabase Auth
-- For demo purposes, we'll assume a user exists or create one

-- Insert demo competitors
INSERT INTO competitors (name, website, industry, description, user_id) VALUES
('Acme Corp', 'https://acme.example', 'Technology', 'Innovative tech solutions', '00000000-0000-0000-0000-000000000001'),
('Globex', 'https://globex.example', 'Finance', 'Global finance powerhouse', '00000000-0000-0000-0000-000000000001'),
('Initech', 'https://initech.example', 'Software', 'Enterprise software provider', '00000000-0000-0000-0000-000000000001');

-- Insert demo insights
INSERT INTO insights (title, summary, type, competitor_id, user_id) VALUES
('Product Launch Announced', 'Acme is launching a new AI feature next quarter.', 'news', (SELECT id FROM competitors WHERE name = 'Acme Corp' LIMIT 1), '00000000-0000-0000-0000-000000000001'),
('Funding Round', 'Globex raised Series B funding to expand operations.', 'funding', (SELECT id FROM competitors WHERE name = 'Globex' LIMIT 1), '00000000-0000-0000-0000-000000000001'),
('Partnership', 'Initech partners with leading cloud provider.', 'partnership', (SELECT id FROM competitors WHERE name = 'Initech' LIMIT 1), '00000000-0000-0000-0000-000000000001');

-- Insert demo alerts
INSERT INTO alerts (type, competitor_name, message, status, user_id) VALUES
('news', 'Acme Corp', 'Acme filed new patents', 'unread', '00000000-0000-0000-0000-000000000001'),
('outage', 'Globex', 'Reported partial service disruption', 'unread', '00000000-0000-0000-0000-000000000001'),
('update', 'Initech', 'New version released', 'unread', '00000000-0000-0000-0000-000000000001');

-- Insert demo integrations
INSERT INTO integrations (name, connected, api_key, config, user_id) VALUES
('Slack', false, null, '{}', '00000000-0000-0000-0000-000000000001'),
('Notion', false, null, '{}', '00000000-0000-0000-0000-000000000001'),
('Email', true, 'demo-api-key', '{"smtp_host": "smtp.example.com"}', '00000000-0000-0000-0000-000000000001');
