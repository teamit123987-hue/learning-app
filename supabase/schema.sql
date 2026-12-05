-- Cambridge Pioneers Learning App — Supabase PostgreSQL Schema
-- Covers Cambridge Primary (Grades 1-6) & Lower Secondary (Grades 7-9)
-- Supports IXL-style Video Tutorials, SmartScore Mastery (0-100), Games, Quizzes, Notes & Awards

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Student Profiles
CREATE TABLE IF NOT EXISTS public.student_profiles (
  id TEXT PRIMARY KEY DEFAULT 'demo-scholar',
  display_name TEXT NOT NULL DEFAULT 'Young Scholar',
  school_name TEXT NOT NULL DEFAULT 'International Pioneers School',
  active_grade INTEGER NOT NULL DEFAULT 4 CHECK (active_grade BETWEEN 1 AND 9),
  total_stars INTEGER NOT NULL DEFAULT 8 CHECK (total_stars >= 0),
  streak_days INTEGER NOT NULL DEFAULT 5 CHECK (streak_days >= 0),
  active_outfit TEXT NOT NULL DEFAULT 'classic_kuma',
  theme_mode TEXT NOT NULL DEFAULT 'light' CHECK (theme_mode IN ('light', 'dark')),
  arabic_hints BOOLEAN NOT NULL DEFAULT TRUE,
  audio_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Cambridge Curriculum Topics (per grade & subject)
CREATE TABLE IF NOT EXISTS public.cambridge_topics (
  id TEXT PRIMARY KEY,
  grade INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 9),
  stage_label TEXT NOT NULL,
  subject TEXT NOT NULL CHECK (subject IN ('math', 'science', 'english')),
  letter_code TEXT NOT NULL,
  title TEXT NOT NULL,
  cambridge_strand TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 3. Skills & Video Tutorials
CREATE TABLE IF NOT EXISTS public.learning_skills (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL REFERENCES public.cambridge_topics(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 9),
  subject TEXT NOT NULL CHECK (subject IN ('math', 'science', 'english')),
  skill_code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  video_title TEXT NOT NULL,
  video_duration_sec INTEGER NOT NULL DEFAULT 36,
  checkpoint_sec INTEGER NOT NULL DEFAULT 18,
  keywords_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  example_json JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- 4. IXL-Style SmartScore Skill Progress
CREATE TABLE IF NOT EXISTS public.skill_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  skill_id TEXT NOT NULL REFERENCES public.learning_skills(id) ON DELETE CASCADE,
  smart_score INTEGER NOT NULL DEFAULT 0 CHECK (smart_score BETWEEN 0 AND 100),
  best_smart_score INTEGER NOT NULL DEFAULT 0 CHECK (best_smart_score BETWEEN 0 AND 100),
  questions_answered INTEGER NOT NULL DEFAULT 0,
  correct_answers INTEGER NOT NULL DEFAULT 0,
  time_elapsed_sec INTEGER NOT NULL DEFAULT 0,
  video_completed BOOLEAN NOT NULL DEFAULT FALSE,
  last_practiced_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, skill_id)
);

-- 5. Quick Quiz / Checkpoint Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 9),
  subject TEXT NOT NULL CHECK (subject IN ('math', 'science', 'english')),
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  stars_earned INTEGER NOT NULL DEFAULT 0,
  details_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Mini-Game High Scores & Completions
CREATE TABLE IF NOT EXISTS public.game_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  game_id TEXT NOT NULL,
  grade INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 9),
  score INTEGER NOT NULL DEFAULT 0,
  stars_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Student Study Notes
CREATE TABLE IF NOT EXISTS public.study_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL DEFAULT 4 CHECK (grade BETWEEN 1 AND 9),
  content TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, grade)
);

-- 8. Earned Badges / Awards / Atlas Milestones
CREATE TABLE IF NOT EXISTS public.earned_awards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  award_code TEXT NOT NULL,
  title TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, award_code)
);

-- Indexes for fast grade/student lookups
CREATE INDEX IF NOT EXISTS idx_topics_grade_subject ON public.cambridge_topics(grade, subject);
CREATE INDEX IF NOT EXISTS idx_skills_grade_topic ON public.learning_skills(grade, topic_id);
CREATE INDEX IF NOT EXISTS idx_skill_progress_student ON public.skill_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_student ON public.quiz_attempts(student_id, created_at DESC);

-- Enable Row Level Security (Backend uses Service Role key; anon policy allows public demo read)
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cambridge_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.earned_awards ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read cambridge topics" ON public.cambridge_topics;
CREATE POLICY "Public read cambridge topics" ON public.cambridge_topics FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read learning skills" ON public.learning_skills;
CREATE POLICY "Public read learning skills" ON public.learning_skills FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow demo profile read/write" ON public.student_profiles;
CREATE POLICY "Allow demo profile read/write" ON public.student_profiles FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo progress read/write" ON public.skill_progress;
CREATE POLICY "Allow demo progress read/write" ON public.skill_progress FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo quizzes read/write" ON public.quiz_attempts;
CREATE POLICY "Allow demo quizzes read/write" ON public.quiz_attempts FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo games read/write" ON public.game_scores;
CREATE POLICY "Allow demo games read/write" ON public.game_scores FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo notes read/write" ON public.study_notes;
CREATE POLICY "Allow demo notes read/write" ON public.study_notes FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo awards read/write" ON public.earned_awards;
CREATE POLICY "Allow demo awards read/write" ON public.earned_awards FOR ALL USING (true) WITH CHECK (true);
