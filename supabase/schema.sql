-- International Pioneers School (IPS) — Live Supabase PostgreSQL Schema
-- Covers Cambridge Early Years (KG1=-1, KG2=0), Primary (Grades 1-6), & Lower Secondary (Grades 7-9)
-- Includes Admin Panel Tables: learning_resources (Storage uploads), custom_questions,
-- custom_science_items, custom_english_items, activity_completions

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper macro note: grade integers encode:
--  -1 = KG 1 (Cambridge Early Years EY2)
--   0 = KG 2 (Cambridge Early Years EY3)
-- 1..9 = Grade 1 .. Grade 9

-- 1. Student Profiles
CREATE TABLE IF NOT EXISTS public.student_profiles (
  id TEXT PRIMARY KEY DEFAULT 'demo-scholar',
  display_name TEXT NOT NULL DEFAULT 'Young Scholar',
  school_name TEXT NOT NULL DEFAULT 'International Pioneers School',
  active_grade INTEGER NOT NULL DEFAULT 4 CHECK (active_grade BETWEEN -1 AND 9),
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
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  stage_label TEXT NOT NULL,
  subject TEXT NOT NULL CHECK (subject IN ('math', 'science', 'english', 'computing', 'art', 'early_years')),
  letter_code TEXT NOT NULL,
  title TEXT NOT NULL,
  cambridge_strand TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 3. Skills & Video Tutorials (Built-in + Admin-created)
CREATE TABLE IF NOT EXISTS public.learning_skills (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL REFERENCES public.cambridge_topics(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  subject TEXT NOT NULL CHECK (subject IN ('math', 'science', 'english', 'computing', 'art', 'early_years')),
  skill_code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  video_title TEXT NOT NULL,
  video_url TEXT,
  video_duration_sec INTEGER NOT NULL DEFAULT 36,
  checkpoint_sec INTEGER NOT NULL DEFAULT 18,
  keywords_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  example_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_custom BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Admin Uploaded Files & Resources (Videos, PDFs, Worksheets, Images, Audio stored in Supabase Storage)
CREATE TABLE IF NOT EXISTS public.learning_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  target_tab TEXT NOT NULL DEFAULT 'videos' CHECK (
    target_tab IN (
      'videos', 'practice', 'quizzes', 'listening', 'reading', 'speaking', 'writing',
      'science', 'computing', 'art', 'english', 'worksheets'
    )
  ),
  resource_type TEXT NOT NULL CHECK (resource_type IN ('video', 'pdf', 'image', 'audio', 'link')),
  title TEXT NOT NULL,
  cambridge_code TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  arabic_hint TEXT NOT NULL DEFAULT '',
  file_url TEXT NOT NULL,
  storage_path TEXT,
  mime_type TEXT,
  file_size_bytes BIGINT DEFAULT 0,
  skill_id TEXT,
  uploaded_by TEXT NOT NULL DEFAULT 'Admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Admin Custom Practice & Quick Quiz Questions
CREATE TABLE IF NOT EXISTS public.custom_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  skill_id TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT 'math',
  question_type TEXT NOT NULL DEFAULT 'choice' CHECK (question_type IN ('choice', 'input')),
  prompt TEXT NOT NULL,
  choices_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  answer TEXT NOT NULL,
  explanation TEXT NOT NULL DEFAULT '',
  hint TEXT NOT NULL DEFAULT '',
  include_in_quiz BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Admin Custom Science / Computing / Art Explorations
CREATE TABLE IF NOT EXISTS public.custom_science_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  subject TEXT NOT NULL DEFAULT 'science' CHECK (subject IN ('science', 'computing', 'art')),
  strand TEXT NOT NULL DEFAULT 'Biology',
  cambridge_code TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '🔬',
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  experiment_title TEXT NOT NULL DEFAULT 'Virtual Lab',
  controls_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  fact_hint TEXT NOT NULL DEFAULT '',
  check_question TEXT NOT NULL,
  check_choices_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  check_answer TEXT NOT NULL,
  check_explanation TEXT NOT NULL DEFAULT '',
  media_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Admin Custom English L-R-S-W Items (Listening, Reading, Speaking, Writing)
CREATE TABLE IF NOT EXISTS public.custom_english_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  mode TEXT NOT NULL DEFAULT 'reading' CHECK (mode IN ('listening', 'reading', 'speaking', 'writing')),
  cambridge_code TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  content_text TEXT NOT NULL,
  question TEXT NOT NULL DEFAULT '',
  choices_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  answer TEXT NOT NULL DEFAULT '',
  arabic_hint TEXT NOT NULL DEFAULT '',
  media_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. IXL-Style SmartScore Skill Progress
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
  streak INTEGER NOT NULL DEFAULT 0,
  last_practiced_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, skill_id)
);

-- 9. Quick Quiz / Checkpoint Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  subject TEXT NOT NULL DEFAULT 'math',
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  stars_earned INTEGER NOT NULL DEFAULT 0,
  details_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Mini-Game High Scores
CREATE TABLE IF NOT EXISTS public.game_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  game_id TEXT NOT NULL,
  grade INTEGER NOT NULL CHECK (grade BETWEEN -1 AND 9),
  score INTEGER NOT NULL DEFAULT 0,
  stars_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Completed L-R-S-W / Science / Computing / Art Activities
CREATE TABLE IF NOT EXISTS public.activity_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  activity_key TEXT NOT NULL,
  stars_earned INTEGER NOT NULL DEFAULT 2,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, activity_key)
);

-- 12. Student Study Notes
CREATE TABLE IF NOT EXISTS public.study_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL DEFAULT 4 CHECK (grade BETWEEN -1 AND 9),
  content TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, grade)
);

-- 13. Earned Badges / Awards
CREATE TABLE IF NOT EXISTS public.earned_awards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.student_profiles(id) ON DELETE CASCADE,
  award_code TEXT NOT NULL,
  title TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, award_code)
);

-- Idempotent Upgrade Constraints on existing tables (if migrating from 1..9 schema)
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN (
    SELECT conrelid::regclass::text AS tbl, conname
    FROM pg_constraint
    WHERE contype = 'c'
      AND connamespace = 'public'::regnamespace
      AND conrelid::regclass::text IN (
        'public.student_profiles', 'public.cambridge_topics', 'public.learning_skills',
        'public.learning_resources', 'public.custom_questions', 'public.custom_science_items',
        'public.custom_english_items', 'public.quiz_attempts', 'public.game_scores', 'public.study_notes',
        'student_profiles', 'cambridge_topics', 'learning_skills',
        'learning_resources', 'custom_questions', 'custom_science_items',
        'custom_english_items', 'quiz_attempts', 'game_scores', 'study_notes'
      )
  ) LOOP
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT IF EXISTS %I', r.tbl, r.conname);
  END LOOP;
END $$;

ALTER TABLE public.student_profiles ADD CONSTRAINT chk_student_active_grade CHECK (active_grade BETWEEN -1 AND 9);
ALTER TABLE public.student_profiles ADD CONSTRAINT chk_student_theme CHECK (theme_mode IN ('light', 'dark'));
ALTER TABLE public.cambridge_topics ADD CONSTRAINT chk_topics_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.cambridge_topics ADD CONSTRAINT chk_topics_subject CHECK (subject IN ('math', 'science', 'english', 'computing', 'art', 'early_years'));
ALTER TABLE public.learning_skills ADD COLUMN IF NOT EXISTS video_url TEXT;
ALTER TABLE public.learning_skills ADD COLUMN IF NOT EXISTS is_custom BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.learning_skills ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE public.learning_skills ADD CONSTRAINT chk_skills_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.learning_skills ADD CONSTRAINT chk_skills_subject CHECK (subject IN ('math', 'science', 'english', 'computing', 'art', 'early_years'));
ALTER TABLE public.skill_progress ADD COLUMN IF NOT EXISTS streak INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.learning_resources ADD COLUMN IF NOT EXISTS cambridge_code TEXT NOT NULL DEFAULT '';
ALTER TABLE public.learning_resources ADD CONSTRAINT chk_res_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.learning_resources ADD CONSTRAINT chk_res_tab CHECK (
  target_tab IN ('videos', 'practice', 'quizzes', 'listening', 'reading', 'speaking', 'writing', 'science', 'computing', 'art', 'english', 'worksheets')
);
ALTER TABLE public.learning_resources ADD CONSTRAINT chk_res_type CHECK (resource_type IN ('video', 'pdf', 'image', 'audio', 'link'));
ALTER TABLE public.custom_questions ADD COLUMN IF NOT EXISTS subject TEXT NOT NULL DEFAULT 'math';
ALTER TABLE public.custom_questions ADD CONSTRAINT chk_cq_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.custom_questions ADD CONSTRAINT chk_cq_type CHECK (question_type IN ('choice', 'input'));
ALTER TABLE public.custom_science_items ADD COLUMN IF NOT EXISTS subject TEXT NOT NULL DEFAULT 'science';
ALTER TABLE public.custom_science_items ADD COLUMN IF NOT EXISTS cambridge_code TEXT NOT NULL DEFAULT '';
ALTER TABLE public.custom_science_items ADD CONSTRAINT chk_csi_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.custom_science_items ADD CONSTRAINT chk_csi_subject CHECK (subject IN ('science', 'computing', 'art'));
ALTER TABLE public.custom_english_items ADD COLUMN IF NOT EXISTS cambridge_code TEXT NOT NULL DEFAULT '';
ALTER TABLE public.custom_english_items ADD CONSTRAINT chk_cei_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.custom_english_items ADD CONSTRAINT chk_cei_mode CHECK (mode IN ('listening', 'reading', 'speaking', 'writing'));

-- Ensure Supabase PostgREST reloads schema cache immediately after migrations
NOTIFY pgrst, 'reload schema';
ALTER TABLE public.quiz_attempts ADD CONSTRAINT chk_qa_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.game_scores ADD CONSTRAINT chk_gs_grade CHECK (grade BETWEEN -1 AND 9);
ALTER TABLE public.study_notes ADD CONSTRAINT chk_sn_grade CHECK (grade BETWEEN -1 AND 9);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_topics_grade_subject ON public.cambridge_topics(grade, subject);
CREATE INDEX IF NOT EXISTS idx_skills_grade_topic ON public.learning_skills(grade, topic_id);
CREATE INDEX IF NOT EXISTS idx_resources_grade_tab ON public.learning_resources(grade, target_tab);
CREATE INDEX IF NOT EXISTS idx_custom_questions_skill ON public.custom_questions(grade, skill_id);
CREATE INDEX IF NOT EXISTS idx_custom_science_grade ON public.custom_science_items(grade, subject);
CREATE INDEX IF NOT EXISTS idx_custom_english_grade ON public.custom_english_items(grade, mode);
CREATE INDEX IF NOT EXISTS idx_skill_progress_student ON public.skill_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_student ON public.quiz_attempts(student_id, created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cambridge_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_science_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_english_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.earned_awards ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read cambridge topics" ON public.cambridge_topics;
CREATE POLICY "Public read cambridge topics" ON public.cambridge_topics FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read learning skills" ON public.learning_skills;
CREATE POLICY "Public read learning skills" ON public.learning_skills FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read/write learning resources" ON public.learning_resources;
CREATE POLICY "Public read/write learning resources" ON public.learning_resources FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read/write custom questions" ON public.custom_questions;
CREATE POLICY "Public read/write custom questions" ON public.custom_questions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read/write custom science" ON public.custom_science_items;
CREATE POLICY "Public read/write custom science" ON public.custom_science_items FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read/write custom english" ON public.custom_english_items;
CREATE POLICY "Public read/write custom english" ON public.custom_english_items FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo profile read/write" ON public.student_profiles;
CREATE POLICY "Allow demo profile read/write" ON public.student_profiles FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo progress read/write" ON public.skill_progress;
CREATE POLICY "Allow demo progress read/write" ON public.skill_progress FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo quizzes read/write" ON public.quiz_attempts;
CREATE POLICY "Allow demo quizzes read/write" ON public.quiz_attempts FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo games read/write" ON public.game_scores;
CREATE POLICY "Allow demo games read/write" ON public.game_scores FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo activities read/write" ON public.activity_completions;
CREATE POLICY "Allow demo activities read/write" ON public.activity_completions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo notes read/write" ON public.study_notes;
CREATE POLICY "Allow demo notes read/write" ON public.study_notes FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow demo awards read/write" ON public.earned_awards;
CREATE POLICY "Allow demo awards read/write" ON public.earned_awards FOR ALL USING (true) WITH CHECK (true);
