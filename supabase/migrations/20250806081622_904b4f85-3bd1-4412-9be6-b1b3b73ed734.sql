-- Store OpenRouter API key securely
-- This will be accessed via Supabase secrets, not stored in database

-- Add R and TypeScript support to existing lessons table
ALTER TABLE lessons ADD COLUMN IF NOT EXISTS language VARCHAR(20) DEFAULT 'python';

-- Update existing lessons to have proper language assignments
UPDATE lessons SET language = 'python' WHERE category LIKE '%Python%' OR category LIKE '%python%';
UPDATE lessons SET language = 'sql' WHERE category LIKE '%SQL%' OR category LIKE '%sql%';

-- Add new R and TypeScript categories
INSERT INTO categories (name, description, sort_order) VALUES 
('R Programming', 'Learn R for data analysis and statistical computing', 3),
('TypeScript', 'Master TypeScript for type-safe JavaScript development', 4)
ON CONFLICT (name) DO NOTHING;

-- Create curriculum structure for all languages
CREATE TABLE IF NOT EXISTS curriculum_paths (
  id SERIAL PRIMARY KEY,
  language VARCHAR(20) NOT NULL,
  level VARCHAR(20) NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  path_name VARCHAR(100) NOT NULL,
  description TEXT,
  lessons_order INTEGER[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on curriculum_paths
ALTER TABLE curriculum_paths ENABLE ROW LEVEL SECURITY;

-- Create policy for curriculum paths
CREATE POLICY "Curriculum paths are readable by everyone" 
ON curriculum_paths 
FOR SELECT 
USING (true);

CREATE POLICY "Curriculum paths are editable by admin" 
ON curriculum_paths 
FOR ALL 
USING ((auth.jwt() ->> 'email'::text) = 'admin@codemia.com'::text);

-- Add user progress tracking with AI feedback
CREATE TABLE IF NOT EXISTS user_ai_feedback (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  lesson_id INTEGER NOT NULL,
  feedback_type VARCHAR(50) NOT NULL, -- 'code_review', 'hint', 'explanation'
  feedback_text TEXT NOT NULL,
  ai_model VARCHAR(50) DEFAULT 'openrouter/horizon-beta',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on user_ai_feedback
ALTER TABLE user_ai_feedback ENABLE ROW LEVEL SECURITY;

-- Create policies for AI feedback
CREATE POLICY "Users can view their own AI feedback" 
ON user_ai_feedback 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own AI feedback" 
ON user_ai_feedback 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Add real-world applications tracking
CREATE TABLE IF NOT EXISTS real_world_applications (
  id SERIAL PRIMARY KEY,
  language VARCHAR(20) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  difficulty_level VARCHAR(20) NOT NULL,
  industry VARCHAR(100),
  use_case TEXT,
  sample_code TEXT,
  learning_objectives TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on real_world_applications
ALTER TABLE real_world_applications ENABLE ROW LEVEL SECURITY;

-- Create policies for real-world applications
CREATE POLICY "Real world applications are readable by everyone" 
ON real_world_applications 
FOR SELECT 
USING (true);

CREATE POLICY "Real world applications are editable by admin" 
ON real_world_applications 
FOR ALL 
USING ((auth.jwt() ->> 'email'::text) = 'admin@codemia.com'::text);