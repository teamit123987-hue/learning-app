import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import pg from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const rawConnectionString = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!rawConnectionString) {
  console.error('Missing POSTGRES_URL_NON_POOLING or POSTGRES_URL in .env');
  process.exit(1);
}

const connectionString = rawConnectionString.replace(/([?&])sslmode=[^&]+(&|$)/, (_, p1, p2) => (p1 === '?' && p2 === '&' ? '?' : p2 === '&' ? p1 : ''));

const schemaSql = fs.readFileSync(path.resolve(__dirname, '../../../supabase/schema.sql'), 'utf8');
const seedSql = fs.readFileSync(path.resolve(__dirname, '../../../supabase/seed.sql'), 'utf8');

const client = new pg.Client({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function main() {
  await client.connect();
  console.log('Connected to Supabase PostgreSQL.');
  await client.query(schemaSql);
  console.log('Applied supabase/schema.sql successfully.');
  await client.query(seedSql);
  console.log('Applied supabase/seed.sql successfully.');
  const { rows } = await client.query('SELECT id, school_name, active_grade, total_stars FROM public.student_profiles');
  console.log('Verified student_profiles rows:', rows);
  await client.end();
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
