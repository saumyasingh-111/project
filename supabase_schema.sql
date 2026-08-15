-- ═══════════════════════════════════════════════════════════════════════════
-- CampusAura — Complete Supabase Schema
-- Run this in your Supabase SQL Editor (Project → SQL Editor → New Query)
-- ═══════════════════════════════════════════════════════════════════════════

-- ─── EXTENSIONS ──────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─── 1. PROFILES (extends Supabase auth.users) ───────────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  name         text not null default '',
  bio          text default '',
  hostel_block text default '',
  room         text default '',
  contact      text default '',
  avatar_url   text default '',
  aura_points  integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── 2. EVENTS ───────────────────────────────────────────────────────────────
create table if not exists public.events (
  id              uuid primary key default uuid_generate_v4(),
  host_id         uuid references public.profiles(id) on delete set null,
  title           text not null,
  description     text default '',
  category        text not null default 'Social',   -- Social | Academic | Gaming | Sports
  vibe            text default 'Smart Casual',
  location        text not null default '',
  datetime        timestamptz,
  ticket_price    numeric(10,2) not null default 0,
  capacity        integer not null default 0,
  slots_taken     integer not null default 0,
  created_at      timestamptz not null default now()
);

-- ─── 3. ASSETS (Rental Marketplace) ─────────────────────────────────────────
create table if not exists public.assets (
  id               uuid primary key default uuid_generate_v4(),
  lender_id        uuid references public.profiles(id) on delete set null,
  title            text not null,
  description      text default '',
  category         text not null default 'Electronics',
  condition        text not null default 'Good',   -- Brand New | Good | Fairly Used
  location         text not null default '',
  contact_number   text default '',
  daily_price      numeric(10,2) not null default 0,
  security_deposit numeric(10,2) not null default 0,
  status           text not null default 'available',  -- available | rented
  rented_until     date,
  image_url        text default '',
  created_at       timestamptz not null default now()
);

-- ─── 4. RENTAL REQUESTS / BOOKINGS ───────────────────────────────────────────
create table if not exists public.rental_requests (
  id               uuid primary key default uuid_generate_v4(),
  asset_id         uuid references public.assets(id) on delete cascade,
  requester_id     uuid references public.profiles(id) on delete cascade,
  requester_name   text not null default '',
  requester_email  text not null default '',
  rental_days      integer not null default 1,
  start_date       date,
  end_date         date,
  status           text not null default 'pending',  -- pending | accepted | declined
  created_at       timestamptz not null default now()
);

-- ─── 5. SNEAKER LISTINGS ─────────────────────────────────────────────────────
create table if not exists public.sneaker_listings (
  id           uuid primary key default uuid_generate_v4(),
  seller_id    uuid references public.profiles(id) on delete set null,
  brand        text not null,
  model        text not null,
  size         text not null default 'UK 9',
  condition    text not null default 'DS',   -- DS | VNDS | Good | Fair
  description  text default '',
  image_url    text default '',
  starting_bid numeric(10,2) not null default 0,
  current_bid  numeric(10,2) not null default 0,
  top_bidder   text default '',
  top_bidder_id uuid references public.profiles(id) on delete set null,
  created_at   timestamptz not null default now()
);

-- ─── 6. SNEAKER BIDS ─────────────────────────────────────────────────────────
create table if not exists public.sneaker_bids (
  id          uuid primary key default uuid_generate_v4(),
  listing_id  uuid references public.sneaker_listings(id) on delete cascade,
  bidder_id   uuid references public.profiles(id) on delete cascade,
  bidder_name text not null default '',
  amount      numeric(10,2) not null,
  placed_at   timestamptz not null default now()
);

-- ─── 7. FIT POLLS ────────────────────────────────────────────────────────────
create table if not exists public.fit_polls (
  id             uuid primary key default uuid_generate_v4(),
  creator_id     uuid references public.profiles(id) on delete set null,
  title          text not null,
  created_at     timestamptz not null default now(),
  expires_at     timestamptz not null default (now() + interval '24 hours')
);

-- ─── 8. POLL OPTIONS ─────────────────────────────────────────────────────────
create table if not exists public.poll_options (
  id              uuid primary key default uuid_generate_v4(),
  poll_id         uuid references public.fit_polls(id) on delete cascade,
  name            text not null,
  vibe            text default '',
  image_url       text default '',
  linked_asset_id uuid references public.assets(id) on delete set null,
  votes           integer not null default 0
);

-- ─── 9. POLL VOTES ───────────────────────────────────────────────────────────
create table if not exists public.poll_votes (
  id         uuid primary key default uuid_generate_v4(),
  poll_id    uuid references public.fit_polls(id) on delete cascade,
  option_id  uuid references public.poll_options(id) on delete cascade,
  voter_id   uuid references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(poll_id, voter_id)   -- one vote per user per poll
);

-- ─── 10. SUGGESTIONS / HELP DESK ─────────────────────────────────────────────
create table if not exists public.suggestions (
  id         uuid primary key default uuid_generate_v4(),
  author_id  uuid references public.profiles(id) on delete set null,
  author     text not null default '',
  type       text not null default 'suggestion',  -- suggestion | helpdesk
  text       text not null,
  answer     text default '',
  votes      integer not null default 0,
  created_at timestamptz not null default now()
);

-- ─── 11. NOTIFICATIONS ───────────────────────────────────────────────────────
create table if not exists public.notifications (
  id         uuid primary key default uuid_generate_v4(),
  for_user   uuid references public.profiles(id) on delete cascade,
  text       text not null,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

-- ═══════════════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS)
-- ═══════════════════════════════════════════════════════════════════════════

-- profiles
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by all" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- events
alter table public.events enable row level security;
create policy "Events visible to all" on public.events for select using (true);
create policy "Authenticated users can insert events" on public.events for insert with check (auth.role() = 'authenticated');
create policy "Host can update own event" on public.events for update using (auth.uid() = host_id);
create policy "Host can delete own event" on public.events for delete using (auth.uid() = host_id);

-- assets
alter table public.assets enable row level security;
create policy "Assets visible to all" on public.assets for select using (true);
create policy "Authenticated users can list assets" on public.assets for insert with check (auth.role() = 'authenticated');
create policy "Lender can update own asset" on public.assets for update using (auth.uid() = lender_id);
create policy "Lender can delete own asset" on public.assets for delete using (auth.uid() = lender_id);

-- rental_requests
alter table public.rental_requests enable row level security;
create policy "Requester sees own requests" on public.rental_requests for select using (auth.uid() = requester_id);
create policy "Lender sees requests for their assets" on public.rental_requests
  for select using (
    exists (select 1 from public.assets a where a.id = asset_id and a.lender_id = auth.uid())
  );
create policy "Authenticated users can create requests" on public.rental_requests for insert with check (auth.role() = 'authenticated');
create policy "Lender can update request status" on public.rental_requests
  for update using (
    exists (select 1 from public.assets a where a.id = asset_id and a.lender_id = auth.uid())
  );

-- sneaker_listings
alter table public.sneaker_listings enable row level security;
create policy "Sneakers visible to all" on public.sneaker_listings for select using (true);
create policy "Authenticated users can list sneakers" on public.sneaker_listings for insert with check (auth.role() = 'authenticated');
create policy "Seller can update own listing" on public.sneaker_listings for update using (auth.uid() = seller_id);

-- sneaker_bids
alter table public.sneaker_bids enable row level security;
create policy "Bids visible to all" on public.sneaker_bids for select using (true);
create policy "Authenticated users can place bids" on public.sneaker_bids for insert with check (auth.role() = 'authenticated');

-- fit_polls
alter table public.fit_polls enable row level security;
create policy "Polls visible to all" on public.fit_polls for select using (true);
create policy "Authenticated users can create polls" on public.fit_polls for insert with check (auth.role() = 'authenticated');

-- poll_options
alter table public.poll_options enable row level security;
create policy "Poll options visible to all" on public.poll_options for select using (true);
create policy "Authenticated users can add options" on public.poll_options for insert with check (auth.role() = 'authenticated');
create policy "Creator can update poll options" on public.poll_options for update
  using (exists (select 1 from public.fit_polls p where p.id = poll_id and p.creator_id = auth.uid()));

-- poll_votes
alter table public.poll_votes enable row level security;
create policy "Votes visible to all" on public.poll_votes for select using (true);
create policy "Users can cast own votes" on public.poll_votes for insert with check (auth.uid() = voter_id);

-- suggestions
alter table public.suggestions enable row level security;
create policy "Suggestions visible to all" on public.suggestions for select using (true);
create policy "Authenticated users can submit" on public.suggestions for insert with check (auth.role() = 'authenticated');
create policy "Author can update" on public.suggestions for update using (auth.uid() = author_id);

-- notifications
alter table public.notifications enable row level security;
create policy "Users see own notifications" on public.notifications for select using (auth.uid() = for_user);
create policy "System can insert notifications" on public.notifications for insert with check (auth.role() = 'authenticated');
create policy "Users can mark own as read" on public.notifications for update using (auth.uid() = for_user);

-- ═══════════════════════════════════════════════════════════════════════════
-- STORAGE BUCKETS
-- Run in SQL Editor OR create via Supabase Dashboard → Storage
-- ═══════════════════════════════════════════════════════════════════════════

-- Create buckets (idempotent):
insert into storage.buckets (id, name, public)
  values ('item-images',   'item-images',   true),
         ('sneaker-photos','sneaker-photos', true),
         ('avatars',       'avatars',        true)
on conflict (id) do nothing;

-- Storage RLS policies
create policy "Anyone can view item images"
  on storage.objects for select using (bucket_id = 'item-images');
create policy "Auth users can upload item images"
  on storage.objects for insert with check (bucket_id = 'item-images' and auth.role() = 'authenticated');
create policy "Owner can delete item image"
  on storage.objects for delete using (bucket_id = 'item-images' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Anyone can view sneaker photos"
  on storage.objects for select using (bucket_id = 'sneaker-photos');
create policy "Auth users can upload sneaker photos"
  on storage.objects for insert with check (bucket_id = 'sneaker-photos' and auth.role() = 'authenticated');
create policy "Owner can delete sneaker photo"
  on storage.objects for delete using (bucket_id = 'sneaker-photos' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Anyone can view avatars"
  on storage.objects for select using (bucket_id = 'avatars');
create policy "Users can upload own avatar"
  on storage.objects for insert with check (bucket_id = 'avatars' and auth.role() = 'authenticated');
create policy "Users can update own avatar"
  on storage.objects for update using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Users can delete own avatar"
  on storage.objects for delete using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
