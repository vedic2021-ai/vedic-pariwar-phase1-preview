-- ============================================================================
-- VEDIC PARIWAR — STRICT ROW LEVEL SECURITY (RLS) POLICIES
-- File: supabase/002_rls_security.sql
-- Purpose: Protect member privacy & enforce National -> Village Officer scope
-- Status: READY FOR PHASE 2 (DO NOT RUN LIVE WITHOUT USER APPROVAL)
-- ============================================================================

-- Helper functions
create or replace function public.fn_current_member_id()
returns uuid language sql stable security definer as $$
  select id from public.members where auth_user_id = auth.uid() limit 1;
$$;

create or replace function public.fn_is_main_admin()
returns boolean language sql stable security definer as $$
  select coalesce((select is_main_admin from public.members where auth_user_id = auth.uid() and is_active = true limit 1), false);
$$;

-- Checks if current user is an active officer covering target location prefix + optional group + specific permission flag
create or replace function public.fn_officer_can(
  p_permission text,
  p_target_location_id uuid,
  p_target_group_id uuid default null
)
returns boolean language sql stable security definer as $$
  select exists (
    select 1
    from public.officers o
    join public.locations ol on ol.id = o.location_id
    join public.locations tl on tl.id = p_target_location_id
    where o.member_id = public.fn_current_member_id()
      and o.is_active = true
      and coalesce((o.permissions ->> p_permission)::boolean, false) = true
      and (o.group_id is null or o.group_id = p_target_group_id)
      and tl.path_code like (ol.path_code || '%')
  );
$$;

-- Enable RLS on ALL tables
alter table public.locations enable row level security;
alter table public.members enable row level security;
alter table public.groups enable row level security;
alter table public.group_memberships enable row level security;
alter table public.officers enable row level security;
alter table public.listing_schemas enable row level security;
alter table public.listings enable row level security;
alter table public.videos enable row level security;
alter table public.media_items enable row level security;
alter table public.app_config enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- 1. LOCATIONS: Public read, Admin write
create policy "locations_public_read" on public.locations for select using (true);
create policy "locations_admin_write" on public.locations for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 2. MEMBERS: Strict Privacy! Never expose private WhatsApp/email publicly
create policy "members_self_read" on public.members
  for select using (
    auth_user_id = auth.uid()
    or public.fn_is_main_admin()
    or public.fn_officer_can('approve_members', location_id, null)
  );

create policy "members_self_update" on public.members
  for update using (auth_user_id = auth.uid() or public.fn_is_main_admin())
  with check (
    -- Non-admins cannot escalate themselves to main admin or self-verify!
    public.fn_is_main_admin()
    or (is_main_admin = false and auth_user_id = auth.uid())
  );

create policy "members_self_insert" on public.members
  for insert with check (auth_user_id = auth.uid() and is_main_admin = false);

-- 3. GROUPS: Public read active groups, Admin manages all
create policy "groups_public_read" on public.groups for select using (is_active = true or public.fn_is_main_admin());
create policy "groups_admin_all" on public.groups for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 4. GROUP MEMBERSHIPS
create policy "gm_self_or_admin_read" on public.group_memberships
  for select using (member_id = public.fn_current_member_id() or public.fn_is_main_admin());

create policy "gm_self_join" on public.group_memberships
  for insert with check (member_id = public.fn_current_member_id() or public.fn_is_main_admin());

create policy "gm_admin_update" on public.group_memberships
  for update using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 5. OFFICERS: Admin only management, self read
create policy "officers_read" on public.officers
  for select using (member_id = public.fn_current_member_id() or public.fn_is_main_admin());
create policy "officers_admin_all" on public.officers
  for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 6. LISTING SCHEMAS: Public read, Admin write
create policy "schemas_read" on public.listing_schemas for select using (is_active = true or public.fn_is_main_admin());
create policy "schemas_admin_all" on public.listing_schemas for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 7. LISTINGS: Public reads approved only; Officer approves strictly in own jurisdiction!
create policy "listings_public_read" on public.listings
  for select using (
    status = 'approved'
    or author_id = public.fn_current_member_id()
    or public.fn_is_main_admin()
    or public.fn_officer_can('approve_listings', location_id, group_id)
  );

create policy "listings_member_submit" on public.listings
  for insert with check (
    author_id = public.fn_current_member_id()
    and (status = 'pending' or public.fn_is_main_admin())
  );

create policy "listings_scoped_update" on public.listings
  for update using (
    public.fn_is_main_admin()
    or public.fn_officer_can('approve_listings', location_id, group_id)
    or (author_id = public.fn_current_member_id() and status = 'pending')
  );

-- 8. VIDEOS: Public reads approved & active YouTube videos
create policy "videos_public_read" on public.videos
  for select using (
    (status = 'approved' and is_active = true)
    or submitted_by = public.fn_current_member_id()
    or public.fn_is_main_admin()
  );

create policy "videos_member_submit" on public.videos
  for insert with check (submitted_by = public.fn_current_member_id());

create policy "videos_admin_manage" on public.videos
  for update using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 9. MEDIA ITEMS
create policy "media_public_read" on public.media_items
  for select using (
    status = 'approved'
    or uploaded_by = public.fn_current_member_id()
    or public.fn_is_main_admin()
  );
create policy "media_member_submit" on public.media_items
  for insert with check (uploaded_by = public.fn_current_member_id() and status = 'pending');
create policy "media_admin_manage" on public.media_items
  for update using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 10. APP CONFIG (Popup & Branding): Public read, Admin write
create policy "config_public_read" on public.app_config for select using (true);
create policy "config_admin_all" on public.app_config for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 11. NOTIFICATIONS
create policy "notif_read" on public.notifications
  for select using (target_member_id is null or target_member_id = public.fn_current_member_id() or public.fn_is_main_admin());
create policy "notif_admin_write" on public.notifications
  for all using (public.fn_is_main_admin()) with check (public.fn_is_main_admin());

-- 12. AUDIT LOGS: Immutable! Admin read-only, insert allowed for authenticated logging
create policy "audit_admin_read" on public.audit_logs for select using (public.fn_is_main_admin());
create policy "audit_insert_only" on public.audit_logs for insert with check (auth.uid() is not null);
