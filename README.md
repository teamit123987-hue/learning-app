# International Pioneers School (IPS) — Cambridge Learning App (Grades 1–9)

A kid-friendly, Cambridge Primary & Lower Secondary (Grades 1–9) interactive learning portal combining a clean school-portal UI with IXL-style Video Tutorials, SmartScore Mastery Practice, Physics Mini-Games, Visual Manipulatives, Cambridge Science & English Studios, and Analytics & Awards.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, `@react-spring/web` physics animations, Lucide Icons, Web Speech API audio narration
- **Backend:** Node.js, Express.js REST API (also Vercel Serverless compatible via `/api`)
- **Database:** Supabase (PostgreSQL + RLS schema in `supabase/schema.sql`)
- **Deployment:** Vercel (`vercel.json` + GitHub CI/CD)

## Local Development

1. Configure environment variables:
   - Copy `.env.example` to `.env` and add your `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
   - Note: If Supabase keys are not yet set, the backend automatically runs in local JSON preview mode (`backend/data/local-store.json`) so you can explore and test every feature immediately.

2. Install dependencies & run both servers:
   ```bash
   npm run install:all
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api/health
