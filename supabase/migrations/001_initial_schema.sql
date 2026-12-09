-- ============================================================================
-- ATHLIX — Complete PostgreSQL / Supabase Schema Migration
-- Includes all 14 core relational tables, indexes, RLS policies, auth trigger,
-- and Supabase Storage bucket configuration for exercise media.
-- ============================================================================

create extension if not exists "pgcrypto";

-- Utility trigger function for updated_at columns
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. USERS (Public application user mirror linked to auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. SPORTS (Catalog)
-- ----------------------------------------------------------------------------
create table if not exists public.sports (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  tagline text not null,
  overview text not null,
  image_url text,
  demand_profile jsonb not null default '[]'::jsonb,
  required_abilities text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists idx_sports_slug on public.sports(slug);

-- ----------------------------------------------------------------------------
-- 4. MUSCLE GROUPS (Catalog)
-- ----------------------------------------------------------------------------
create table if not exists public.muscle_groups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  body_region text not null,
  description text
);

-- ----------------------------------------------------------------------------
-- 7. GOALS (Performance & Everyday Fitness Goals)
-- ----------------------------------------------------------------------------
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  mode text not null check (mode in ('athlete', 'everyday', 'both')),
  description text
);

-- ----------------------------------------------------------------------------
-- 2. USER PROFILES (Smart Training Profile; BMI is never stored as classification)
-- ----------------------------------------------------------------------------
create table if not exists public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  age integer check (age is null or (age >= 13 and age <= 100)),
  height_cm numeric(5,1) check (height_cm is null or (height_cm >= 100 and height_cm <= 250)),
  weight_kg numeric(5,1) check (weight_kg is null or (weight_kg >= 30 and weight_kg <= 250)),
  active_mode text not null default 'athlete' check (active_mode in ('athlete', 'everyday')),
  selected_sport_id uuid references public.sports(id) on delete set null,
  experience_level text not null default 'beginner' check (experience_level in ('beginner', 'intermediate', 'advanced')),
  readiness_level text not null default 'steady' check (readiness_level in ('building', 'steady', 'high')),
  weekly_availability integer not null default 4 check (weekly_availability between 1 and 7),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_user_profiles_user_id on public.user_profiles(user_id);

create trigger trg_user_profiles_updated_at
  before update on public.user_profiles
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 14. TRAINING PREFERENCES (Equipment, session duration, functional prefs)
-- ----------------------------------------------------------------------------
create table if not exists public.training_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  selected_goals text[] not null default '{}',
  available_equipment text[] not null default '{bodyweight}',
  preferred_session_minutes integer not null default 45 check (preferred_session_minutes in (30, 45, 60, 75)),
  joint_friendly boolean not null default false,
  functional_preferences text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create index if not exists idx_training_preferences_user_id on public.training_preferences(user_id);

create trigger trg_training_preferences_updated_at
  before update on public.training_preferences
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. EXERCISES
-- ----------------------------------------------------------------------------
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  exercise_type text not null check (exercise_type in ('plyometrics', 'strength', 'agility', 'mobility', 'endurance', 'balance', 'core')),
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced')),
  equipment text[] not null default '{bodyweight}',
  primary_muscle_id uuid references public.muscle_groups(id) on delete set null,
  target_muscles text[] not null default '{}',
  media_image_url text,
  media_video_url text,
  duration_hint text,
  description text not null,
  instructions text[] not null default '{}',
  common_mistakes text[] not null default '{}',
  safety_instructions text[] not null default '{}',
  coaching_cue text,
  created_at timestamptz not null default now()
);

create index if not exists idx_exercises_slug on public.exercises(slug);
create index if not exists idx_exercises_type_difficulty on public.exercises(exercise_type, difficulty);

-- ----------------------------------------------------------------------------
-- 6. EXERCISE-SPORT RELATIONSHIPS (Many-to-Many)
-- ----------------------------------------------------------------------------
create table if not exists public.exercise_sports (
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  sport_id uuid not null references public.sports(id) on delete cascade,
  relevance_score integer not null default 80 check (relevance_score between 1 and 100),
  primary key (exercise_id, sport_id)
);

create index if not exists idx_exercise_sports_sport_id on public.exercise_sports(sport_id);

-- ----------------------------------------------------------------------------
-- 8. TRAINING PROGRAMS
-- ----------------------------------------------------------------------------
create table if not exists public.training_programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  mode text not null check (mode in ('athlete', 'everyday')),
  sport_id uuid references public.sports(id) on delete set null,
  fitness_pillar text,
  level text not null check (level in ('beginner', 'intermediate', 'advanced')),
  duration_weeks integer not null default 4 check (duration_weeks >= 1),
  days_per_week integer not null default 4 check (days_per_week between 1 and 7),
  session_minutes integer not null default 45,
  goals text[] not null default '{}',
  equipment_required text[] not null default '{bodyweight}',
  summary text not null,
  progression_rule text not null,
  cover_image_url text,
  is_system_template boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_training_programs_mode_sport on public.training_programs(mode, sport_id);

-- ----------------------------------------------------------------------------
-- 9. PROGRAM DAYS
-- ----------------------------------------------------------------------------
create table if not exists public.program_days (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.training_programs(id) on delete cascade,
  day_number integer not null check (day_number between 1 and 7),
  day_name text not null,
  title text not null,
  focus text not null,
  is_recovery_day boolean not null default false,
  estimated_minutes integer not null default 45,
  warmup text[] not null default '{}',
  cooldown text[] not null default '{}',
  unique (program_id, day_number)
);

create index if not exists idx_program_days_program_id on public.program_days(program_id);

-- ----------------------------------------------------------------------------
-- 10. PROGRAM EXERCISES
-- ----------------------------------------------------------------------------
create table if not exists public.program_exercises (
  id uuid primary key default gen_random_uuid(),
  program_day_id uuid not null references public.program_days(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  sort_order integer not null default 1,
  sets integer not null default 3,
  reps text not null,
  rest_seconds integer not null default 60,
  notes text
);

create index if not exists idx_program_exercises_day_id on public.program_exercises(program_day_id);

-- ----------------------------------------------------------------------------
-- 11. USER PROGRAMS (Active / Generated Plans assigned to a user)
-- ----------------------------------------------------------------------------
create table if not exists public.user_programs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  program_id uuid references public.training_programs(id) on delete set null,
  custom_title text not null,
  mode text not null check (mode in ('athlete', 'everyday')),
  sport_slug text,
  plan_snapshot jsonb not null,
  is_active boolean not null default true,
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_user_programs_user_active on public.user_programs(user_id, is_active);

create trigger trg_user_programs_updated_at
  before update on public.user_programs
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 12. WORKOUT LOGS
-- ----------------------------------------------------------------------------
create table if not exists public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  user_program_id uuid references public.user_programs(id) on delete set null,
  program_slug text not null,
  program_title text not null,
  day_number integer not null check (day_number between 1 and 7),
  day_title text not null,
  mode text not null check (mode in ('athlete', 'everyday')),
  duration_minutes integer not null check (duration_minutes >= 1),
  completed_exercises integer not null default 0,
  total_exercises integer not null default 0,
  rpe integer not null default 7 check (rpe between 1 and 10),
  notes text,
  completed_at timestamptz not null default now()
);

create index if not exists idx_workout_logs_user_completed on public.workout_logs(user_id, completed_at desc);

-- ----------------------------------------------------------------------------
-- 13. USER PROGRESS (Goal progress & streak snapshots)
-- ----------------------------------------------------------------------------
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  goal_id uuid references public.goals(id) on delete set null,
  goal_slug text not null,
  score integer not null default 50 check (score between 0 and 100),
  weekly_delta integer not null default 0,
  current_streak integer not null default 0,
  total_sessions integer not null default 0,
  recorded_at timestamptz not null default now(),
  unique (user_id, goal_slug)
);

create index if not exists idx_user_progress_user_id on public.user_progress(user_id);

-- ----------------------------------------------------------------------------
-- AUTO-PROVISION PUBLIC USER + DEFAULT PROFILE ON SUPABASE AUTH SIGNUP
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  insert into public.user_profiles (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.training_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

-- ----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
alter table public.users enable row level security;
alter table public.user_profiles enable row level security;
alter table public.training_preferences enable row level security;
alter table public.user_programs enable row level security;
alter table public.workout_logs enable row level security;
alter table public.user_progress enable row level security;
alter table public.sports enable row level security;
alter table public.muscle_groups enable row level security;
alter table public.goals enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_sports enable row level security;
alter table public.training_programs enable row level security;
alter table public.program_days enable row level security;
alter table public.program_exercises enable row level security;

-- Public read-only access for reference catalog tables
create policy "Public read sports" on public.sports for select using (true);
create policy "Public read muscle_groups" on public.muscle_groups for select using (true);
create policy "Public read goals" on public.goals for select using (true);
create policy "Public read exercises" on public.exercises for select using (true);
create policy "Public read exercise_sports" on public.exercise_sports for select using (true);
create policy "Public read training_programs" on public.training_programs for select using (true);
create policy "Public read program_days" on public.program_days for select using (true);
create policy "Public read program_exercises" on public.program_exercises for select using (true);

-- Strict owner-only policies for personal user data
create policy "Users select own row" on public.users for select using (auth.uid() = id);
create policy "Users update own row" on public.users for update using (auth.uid() = id);

create policy "Users select own profile" on public.user_profiles for select using (auth.uid() = user_id);
create policy "Users insert own profile" on public.user_profiles for insert with check (auth.uid() = user_id);
create policy "Users update own profile" on public.user_profiles for update using (auth.uid() = user_id);

create policy "Users select own preferences" on public.training_preferences for select using (auth.uid() = user_id);
create policy "Users insert own preferences" on public.training_preferences for insert with check (auth.uid() = user_id);
create policy "Users update own preferences" on public.training_preferences for update using (auth.uid() = user_id);

create policy "Users select own programs" on public.user_programs for select using (auth.uid() = user_id);
create policy "Users insert own programs" on public.user_programs for insert with check (auth.uid() = user_id);
create policy "Users update own programs" on public.user_programs for update using (auth.uid() = user_id);
create policy "Users delete own programs" on public.user_programs for delete using (auth.uid() = user_id);

create policy "Users select own workout_logs" on public.workout_logs for select using (auth.uid() = user_id);
create policy "Users insert own workout_logs" on public.workout_logs for insert with check (auth.uid() = user_id);
create policy "Users delete own workout_logs" on public.workout_logs for delete using (auth.uid() = user_id);

create policy "Users select own progress" on public.user_progress for select using (auth.uid() = user_id);
create policy "Users insert own progress" on public.user_progress for insert with check (auth.uid() = user_id);
create policy "Users update own progress" on public.user_progress for update using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- SUPABASE STORAGE BUCKET FOR EXERCISE IMAGES & VIDEOS
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('exercise-media', 'exercise-media', true)
on conflict (id) do nothing;

create policy "Public read exercise media"
  on storage.objects for select
  using (bucket_id = 'exercise-media');
