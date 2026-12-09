# ATHLIX — Train Smart. Perform Strong.

**ATHLIX** is a full-stack SportsTech training platform built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL, Auth, Storage, and Row Level Security).

It supports two switchable training modes on a single account:
1. **Athlete Performance** — Sport-specific conditioning for Basketball, Football, Cricket, Volleyball, Badminton, and Athletics.
2. **Everyday Fitness** — General strength, mobility, endurance, flexibility, balance, and sustainable wellbeing without unrealistic body ideals or automatic weight prescriptions.

## Key Features & Routes

- `/` — Responsive SportsTech landing page
- `/sports` & `/sports/[sport]` — Sport demand profiles, muscle groups, exercises, and curated programs
- `/fitness` — Everyday Fitness mode hub with interactive pillar, level, and equipment matching
- `/exercises` & `/exercises/[exercise]` — Searchable exercise library with filters (sport, muscle group, type, difficulty, equipment), step-by-step instructions, common mistakes, and safety cues
- `/programs` & `/programs/[program]` — Transparent rules-based **Training Plan Builder** with weekly schedules, sets/reps/rest, recovery days, and workout completion logging
- `/assessment` — **Smart Training Profile** collecting essential readiness inputs and optional contextual BMI (never used to classify athletes or prescribe weight changes)
- `/dashboard` — Personalized training dashboard with mode switcher, today's workout checklist, weekly schedule, SVG charts, goal progress, and workout history
- `/profile`, `/login`, `/signup` — Account management, Supabase Auth login/signup/password reset

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Required variables for live Supabase integration:
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase public anon key
- `NEXT_PUBLIC_SITE_URL` — Public site URL (e.g., `http://localhost:3000`)
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only key (optional; **never** expose in frontend code)

> **Development Mode Note:** If Supabase credentials are not configured yet, ATHLIX runs cleanly in **Local Preview Mode** using realistic sample data and browser `localStorage` persistence, and clearly displays a preview status banner instead of pretending live database/auth persistence is active.

## Database & Storage Setup (Supabase)

Run the SQL files in order inside your Supabase SQL Editor:
1. `supabase/migrations/001_initial_schema.sql` — Creates all 14 tables (`users`, `user_profiles`, `sports`, `muscle_groups`, `exercises`, `exercise_sports`, `goals`, `training_programs`, `program_days`, `program_exercises`, `user_programs`, `workout_logs`, `user_progress`, `training_preferences`), indexes, RLS policies, auth user provisioning trigger, and the `exercise-media` storage bucket.
2. `supabase/seed.sql` — Seeds initial sports, muscle groups, goals, and starter exercises.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
