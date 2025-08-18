-- Fix migration: add NOT VALID check to avoid existing row violations and create new structures

-- 1) Lessons language constraint (soft-enforce, future writes only)
ALTER TABLE lessons DROP CONSTRAINT IF EXISTS lessons_language_check;
ALTER TABLE lessons 
  ADD CONSTRAINT lessons_language_check 
  CHECK (language IN ('python','typescript','c','cpp','javascript')) NOT VALID;

-- 2) Structured learning paths
CREATE TABLE IF NOT EXISTS learning_paths (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  language TEXT NOT NULL,
  difficulty_level TEXT NOT NULL CHECK (difficulty_level IN ('beginner','intermediate','advanced')),
  topic_category TEXT NOT NULL CHECK (topic_category IN ('fundamentals','dsa','system_design','web_development','algorithms')),
  prerequisite_paths INTEGER[] DEFAULT '{}',
  lesson_order INTEGER[] DEFAULT '{}',
  estimated_hours INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Learning paths are readable by everyone" 
ON learning_paths FOR SELECT USING (true);

CREATE POLICY "Learning paths are editable by admin" 
ON learning_paths FOR ALL USING ((auth.jwt() ->> 'email') = 'admin@codemia.com');

-- 3) User progress tracking
CREATE TABLE IF NOT EXISTS user_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  lesson_id INTEGER NOT NULL,
  path_id INTEGER REFERENCES learning_paths(id),
  current_code TEXT,
  hints_used INTEGER DEFAULT 0,
  ai_interactions INTEGER DEFAULT 0,
  completion_time INTERVAL,
  struggle_points JSONB DEFAULT '{}',
  mastery_level INTEGER DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 100),
  last_active TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own progress" 
ON user_progress FOR ALL USING (auth.uid() = user_id);

-- 4) Coding challenges for DSA / CS topics
CREATE TABLE IF NOT EXISTS coding_challenges (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy','medium','hard')),
  language TEXT NOT NULL,
  topic_tags TEXT[] DEFAULT '{}',
  starter_code TEXT,
  solution_code TEXT,
  test_cases JSONB NOT NULL,
  hints JSONB DEFAULT '[]',
  related_concepts TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE coding_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Challenges are readable by everyone" 
ON coding_challenges FOR SELECT USING (true);
CREATE POLICY "Challenges are editable by admin" 
ON coding_challenges FOR ALL USING ((auth.jwt() ->> 'email') = 'admin@codemia.com');

-- 5) Enrich AI feedback tracking
DO $$ BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='user_ai_feedback' AND column_name='code_snapshot'
  ) THEN
    ALTER TABLE user_ai_feedback ADD COLUMN code_snapshot TEXT;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='user_ai_feedback' AND column_name='improvement_suggestions'
  ) THEN
    ALTER TABLE user_ai_feedback ADD COLUMN improvement_suggestions JSONB DEFAULT '{}';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='user_ai_feedback' AND column_name='concept_mastery'
  ) THEN
    ALTER TABLE user_ai_feedback ADD COLUMN concept_mastery JSONB DEFAULT '{}';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='user_ai_feedback' AND column_name='follow_up_questions'
  ) THEN
    ALTER TABLE user_ai_feedback ADD COLUMN follow_up_questions TEXT[] DEFAULT '{}';
  END IF;
END $$;

-- 6) Personalized analytics
CREATE TABLE IF NOT EXISTS ai_learning_analytics (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  learning_pattern JSONB DEFAULT '{}',
  weak_areas TEXT[] DEFAULT '{}',
  strong_areas TEXT[] DEFAULT '{}',
  recommended_focus TEXT[] DEFAULT '{}',
  study_session_duration INTERVAL,
  last_updated TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE ai_learning_analytics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own analytics" 
ON ai_learning_analytics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own analytics" 
ON ai_learning_analytics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can modify their own analytics" 
ON ai_learning_analytics FOR UPDATE USING (auth.uid() = user_id);