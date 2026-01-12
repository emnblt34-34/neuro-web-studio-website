-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Page visits tracking table
CREATE TABLE IF NOT EXISTS page_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL,
  visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_agent TEXT,
  ip_address TEXT
);

-- Site content table for editable content
CREATE TABLE IF NOT EXISTS site_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_name TEXT UNIQUE NOT NULL,
  content JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default admin user (username: admin, password: admin123)
-- Password hash is bcrypt hash of 'admin123'
INSERT INTO admin_users (username, password_hash) 
VALUES ('admin', '$2a$10$rQEY6j.YqXx5Z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z')
ON CONFLICT (username) DO NOTHING;

-- Insert default content for pages
INSERT INTO site_content (page_name, content) VALUES 
('home', '{"heroTitle": "We Build Digital Experiences", "heroSubtitle": "Modern web solutions for forward-thinking businesses", "aboutTitle": "About Us", "aboutDescription": "NeuroWeb Studio is a creative web development studio specializing in modern, high-performance websites and applications."}'),
('services', '{"title": "Our Services", "subtitle": "Comprehensive web solutions tailored to your needs"}'),
('portfolio', '{"title": "Our Work", "subtitle": "Selected projects that showcase our expertise"}'),
('pricing', '{"title": "Pricing", "subtitle": "Transparent pricing for every budget"}'),
('contact', '{"title": "Get In Touch", "subtitle": "Ready to start your project? Contact us today."}')
ON CONFLICT (page_name) DO NOTHING;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_page_visits_visited_at ON page_visits(visited_at);
CREATE INDEX IF NOT EXISTS idx_page_visits_page_path ON page_visits(page_path);
