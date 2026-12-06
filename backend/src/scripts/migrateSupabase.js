import dns from 'dns';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import pg from 'pg';
import { createClient } from '@supabase/supabase-js';

dns.setDefaultResultOrder('ipv4first');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const baseConn = process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL_NON_POOLING;
const candidates = [
  process.env.POSTGRES_URL_NON_POOLING ? process.env.POSTGRES_URL_NON_POOLING.replace(':5432/', ':6543/') : null,
  process.env.POSTGRES_URL,
  process.env.POSTGRES_PRISMA_URL,
  baseConn
].filter(Boolean);

if (candidates.length === 0) {
  console.error('Missing POSTGRES_URL_NON_POOLING or POSTGRES_URL in .env');
  process.exit(1);
}

const schemaSql = fs.readFileSync(path.resolve(__dirname, '../../../supabase/schema.sql'), 'utf8');
const seedSql = fs.readFileSync(path.resolve(__dirname, '../../../supabase/seed.sql'), 'utf8');

function sanitizeConnStr(raw) {
  return raw.replace(/([?&])sslmode=[^&]+(&|$)/, (_, p1, p2) => (p1 === '?' && p2 === '&' ? '?' : p2 === '&' ? p1 : ''));
}

async function connectWithFallback() {
  let lastErr = null;
  for (const raw of candidates) {
    const connectionString = sanitizeConnStr(raw);
    const client = new pg.Client({
      connectionString,
      ssl: { rejectUnauthorized: false },
      connectionTimeoutMillis: 15000
    });
    try {
      await client.connect();
      return client;
    } catch (err) {
      lastErr = err;
      console.warn('Postgres connection candidate failed, trying next:', err.message);
      await client.end().catch(() => {});
    }
  }
  throw lastErr;
}

async function ensureStorageBucket() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return;
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = (buckets || []).some((b) => b.name === 'learning-assets');
  if (!exists) {
    const { error } = await supabase.storage.createBucket('learning-assets', {
      public: true,
      fileSizeLimit: 52428800
    });
    if (error) console.warn('Storage bucket create notice:', error.message);
    else console.log('Created public Supabase Storage bucket: learning-assets');
  } else {
    console.log('Verified public Supabase Storage bucket: learning-assets');
  }
}

async function main() {
  const client = await connectWithFallback();
  console.log('Connected to Supabase PostgreSQL.');
  await client.query(schemaSql);
  console.log('Applied updated KG1-G9 supabase/schema.sql successfully.');
  await client.query(seedSql);
  console.log('Applied supabase/seed.sql successfully.');
  const { rows } = await client.query('SELECT id, school_name, active_grade, total_stars FROM public.student_profiles');
  console.log('Verified student_profiles rows:', rows);
  await client.end();
  await ensureStorageBucket();
  process.exit(0);
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
