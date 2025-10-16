-- Items table
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text generated always as (regexp_replace(lower(name), '[^a-z0-9]+', '-', 'g')) stored,
  price numeric(12,2) not null check (price >= 0),
  description text,
  category text,               -- e.g., Pistol, Rifle, Shotgun, NFA, Optics, Parts
  manufacturer text,
  model text,
  caliber text,
  condition text,              -- e.g., New, Like New, Used
  sku text,
  upc text,
  action text,                 -- e.g., Striker, DA/SA, Bolt, etc.
  capacity text,
  msrp numeric(12,2),
  tags text[] default '{}',    -- e.g., {LE, MIL, GOV}
  primary_image_url text,      -- main/featured image URL
  created_at timestamptz default now()
);

-- Item images table for multiple images per item
create table if not exists public.item_images (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order integer default 0, -- for ordering images
  is_primary boolean default false, -- mark primary image
  created_at timestamptz default now()
);

-- Public storage bucket for images
insert into storage.buckets (id, name, public) values ('items', 'items', true)
on conflict (id) do nothing;

-- RLS: public read
alter table public.items enable row level security;
alter table public.item_images enable row level security;

create policy "Public read inventory"
on public.items for select
to anon
using (true);

create policy "Public read item images"
on public.item_images for select
to anon
using (true);

-- Allow inserts for development/seeding (you may want to restrict this in production)
create policy "Allow inserts for items"
on public.items for insert
to anon
with check (true);

create policy "Allow inserts for item images"
on public.item_images for insert
to anon
with check (true);

-- Storage policy: public read on 'items' bucket
create policy "Public read images"
on storage.objects for select
to anon
using (bucket_id = 'items');

-- Storage policy: allow uploads to 'items' bucket
create policy "Allow uploads to items bucket"
on storage.objects for insert
to anon
with check (bucket_id = 'items');
