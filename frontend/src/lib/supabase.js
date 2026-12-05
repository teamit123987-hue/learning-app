import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL || '';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isFrontendSupabaseReady =
  Boolean(url) &&
  Boolean(anonKey) &&
  !url.includes('your-project-id') &&
  !anonKey.includes('your-supabase-');

export const supabaseClient = isFrontendSupabaseReady ? createClient(url, anonKey) : null;
