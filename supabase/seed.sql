-- Seed Default Student Profile & Initial Awards for Cambridge Pioneers Academy (Grades 1-9)
INSERT INTO public.student_profiles (
  id, display_name, school_name, active_grade, total_stars, streak_days, active_outfit, theme_mode, arabic_hints, audio_enabled
)
VALUES (
  'demo-scholar', 'Young Scholar', 'International Pioneers School', 4, 8, 5, 'classic_kuma', 'light', true, true
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.study_notes (student_id, grade, content)
VALUES (
  'demo-scholar',
  4,
  'Cambridge Grade 4 Notes:
• Equivalent fractions: multiply numerator and denominator by the same number!
• Perimeter = total distance around a 2D shape.'
)
ON CONFLICT (student_id, grade) DO NOTHING;

INSERT INTO public.earned_awards (student_id, award_code, title)
VALUES
  ('demo-scholar', 'first_steps', 'Cambridge Explorer'),
  ('demo-scholar', 'streak_5', '5-Day Study Streak')
ON CONFLICT (student_id, award_code) DO NOTHING;
