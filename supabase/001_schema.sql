-- ============================================================================
-- VEDIC PARIWAR — OM SHREE VEDIC PARIWAR FOUNDATION
-- File: supabase/001_schema.sql
-- Purpose: 100% Free-First PostgreSQL Schema (Supabase Free Tier, No Card)
-- Status: READY FOR PHASE 2 (DO NOT RUN LIVE WITHOUT USER APPROVAL)
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. REGIONAL HIERARCHY: National -> State -> District -> Block -> Panchayat -> Village
-- ============================================================================
create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  level text not null check (level in ('national', 'state', 'district', 'block', 'panchayat', 'village')),
  name_hi text not null,
  name_en text not null,
  parent_id uuid references public.locations(id) on delete restrict,
  path_code text not null unique, -- e.g. 'IN/MP/IND/MHW/KDR/KDR' for fast RLS prefix checks
  lat double precision,
  lng double precision,
  created_at timestamptz not null default now()
);

create index if not exists idx_locations_path on public.locations (path_code text_pattern_ops);
create index if not exists idx_locations_parent on public.locations (parent_id);

-- ============================================================================
-- 2. MEMBERS (1 Member = 1 Main Account, WhatsApp Identity, Optional PIN)
-- ============================================================================
create sequence if not exists public.vp_member_seq start 1001;

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique, -- Links to auth.users(id) on Supabase Auth (Email/Google)
  main_vp_id text not null unique default ('VP-IN-' || nextval('public.vp_member_seq')::text),
  full_name text not null check (char_length(full_name) >= 2),
  whatsapp_e164 text not null unique check (whatsapp_e164 ~ '^\+?[1-9][0-9]{9,14}$'),
  verification_status text not null default 'pending_wa'
    check (verification_status in ('unverified', 'pending_wa', 'verified', 'suspended')),
  verification_code text default ('VP-' || lpad((floor(random() * 900000) + 100000)::int::text, 6, '0')),
  email text unique,
  pin_hash text, -- Optional bcrypt/argon2 hash (NULL allowed; never plaintext!)
  location_id uuid references public.locations(id) on delete set null,
  profile_data jsonb not null default '{}'::jsonb, -- Admin-defined dynamic profile fields
  is_main_admin boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_members_loc on public.members (location_id);
create index if not exists idx_members_verif on public.members (verification_status);

-- Public-safe member directory view (NEVER exposes WhatsApp, Email, PIN, or Verification Code!)
create or replace view public.public_member_cards as
select
  id,
  main_vp_id,
  full_name,
  verification_status,
  location_id,
  created_at
from public.members
where is_active = true;

-- ============================================================================
-- 3. GROUPS & INDEPENDENT MEMBERSHIPS
-- ============================================================================
create sequence if not exists public.vp_group_member_seq start 1001;

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code_prefix text not null unique check (code_prefix ~ '^[A-Z]{2,5}$'),
  name_en text not null,
  name_hi text not null,
  description text not null,
  logo_url text,
  banner_url text,
  theme_color text not null default '#0e3220',
  require_listing_approval boolean not null default true,
  require_video_approval boolean not null default true,
  is_active boolean not null default true,
  settings jsonb not null default '{}'::jsonb,
  created_by uuid references public.members(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.group_memberships (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  group_member_id text unique, -- Auto-generated as VPG-<PREFIX>-<SEQ>
  role text not null default 'member' check (role in ('member', 'volunteer', 'lead', 'officer')),
  status text not null default 'active' check (status in ('pending', 'active', 'removed')),
  joined_at timestamptz not null default now(),
  unique (member_id, group_id)
);

-- Auto-generate separate Group Membership ID on insert
create or replace function public.fn_set_group_member_id()
returns trigger language plpgsql as $$
declare
  v_prefix text;
begin
  if new.group_member_id is null then
    select code_prefix into v_prefix from public.groups where id = new.group_id;
    new.group_member_id := 'VPG-' || coalesce(v_prefix, 'GRP') || '-' || lpad(nextval('public.vp_group_member_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists trg_set_group_member_id on public.group_memberships;
create trigger trg_set_group_member_id
before insert on public.group_memberships
for each row execute function public.fn_set_group_member_id();

-- ============================================================================
-- 4. OFFICERS & GRANULAR PERMISSIONS
-- ============================================================================
create table if not exists public.officers (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  group_id uuid references public.groups(id) on delete cascade, -- NULL = All Groups
  location_id uuid not null references public.locations(id) on delete restrict,
  title text not null,
  permissions jsonb not null default '{
    "approve_members": false,
    "approve_listings": true,
    "approve_videos": false,
    "manage_media": false,
    "view_reports": true
  }'::jsonb,
  is_active boolean not null default true,
  appointed_by uuid references public.members(id),
  created_at timestamptz not null default now()
);

create index if not exists idx_officers_member on public.officers (member_id);
create index if not exists idx_officers_location on public.officers (location_id);

-- ============================================================================
-- 5. DYNAMIC PROFILE & LISTING SCHEMAS + UNIVERSAL LISTINGS
-- ============================================================================
create table if not exists public.listing_schemas (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references public.groups(id) on delete cascade, -- NULL = Global Field
  field_key text not null,
  label_hi text not null,
  label_en text,
  field_type text not null check (field_type in ('text', 'number', 'textarea', 'select', 'date', 'url')),
  options jsonb default '[]'::jsonb,
  is_required boolean not null default false,
  display_order integer not null default 0,
  is_active boolean not null default true,
  unique (group_id, field_key)
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  author_id uuid references public.members(id) on delete set null,
  location_id uuid not null references public.locations(id) on delete restrict,
  title text not null check (char_length(title) >= 3),
  category text not null,
  description text not null,
  dynamic_fields jsonb not null default '{}'::jsonb,
  photo_urls jsonb not null default '[]'::jsonb,
  lat double precision,
  lng double precision,
  location_verified boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'archived')),
  approved_by uuid references public.members(id),
  approved_at timestamptz,
  idempotency_key text unique, -- Prevents duplicate submission on double-click / poor network
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_listings_status on public.listings (status);
create index if not exists idx_listings_group on public.listings (group_id);
create index if not exists idx_listings_location on public.listings (location_id);

-- ============================================================================
-- 6. YOUTUBE VIDEO MANAGEMENT & PLAYLISTS
-- ============================================================================
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  playlist_name text not null default 'सामान्य सत्र',
  youtube_id text not null check (youtube_id ~ '^[a-zA-Z0-9_-]{11}$'),
  title text not null,
  description text,
  thumbnail_url text,
  display_order integer not null default 0,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_active boolean not null default true,
  submitted_by uuid references public.members(id),
  approved_by uuid references public.members(id),
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 7. MEDIA GALLERY, ALBUMS & DOCUMENTS (Supabase Free 1 GB Bucket)
-- ============================================================================
create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  album_name text not null default 'General',
  item_type text not null check (item_type in ('photo', 'pdf', 'document', 'short_clip')),
  title text not null,
  file_url text not null,
  file_size_kb integer not null check (file_size_kb <= 51200), -- Protect free 1 GB quota
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  uploaded_by uuid references public.members(id),
  approved_by uuid references public.members(id),
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 8. NO-CODE BRANDING & WELCOME POPUP CONFIG
-- ============================================================================
create table if not exists public.app_config (
  config_key text primary key, -- 'branding', 'popup_config', 'feature_flags'
  config_value jsonb not null,
  updated_by uuid references public.members(id),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 9. IN-APP NOTIFICATIONS & IMMUTABLE AUDIT LOGS
-- ============================================================================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  target_member_id uuid references public.members(id) on delete cascade, -- NULL = Broadcast
  group_id uuid references public.groups(id) on delete cascade,
  title text not null,
  body text not null,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.members(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_created on public.audit_logs (created_at desc);

-- Auto-update updated_at timestamps
create or replace function public.fn_touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_members_touch on public.members;
create trigger trg_members_touch before update on public.members for each row execute function public.fn_touch_updated_at();

drop trigger if exists trg_groups_touch on public.groups;
create trigger trg_groups_touch before update on public.groups for each row execute function public.fn_touch_updated_at();

drop trigger if exists trg_listings_touch on public.listings;
create trigger trg_listings_touch before update on public.listings for each row execute function public.fn_touch_updated_at();

-- Free Health Check RPC (used by optional GitHub Actions ping to avoid 7-day pause)
create or replace function public.fn_health_ping()
returns jsonb language sql security definer as $$
  select jsonb_build_object('status', 'ok', 'ts', now(), 'app', 'VEDIC_PARIWAR');
$$;
