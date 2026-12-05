import app from './app.js';
import { isSupabaseConfigured } from './config/supabase.js';

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Cambridge Pioneers Node.js API running on http://localhost:${PORT}`);
  console.log(
    isSupabaseConfigured
      ? 'Supabase mode: CONNECTED'
      : 'Supabase mode: LOCAL PREVIEW (waiting for SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY in .env)'
  );
});
