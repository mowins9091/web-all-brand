-- Skema database Autoverse ID untuk Supabase. Jalankan di SQL Editor, lalu jalankan seed.sql.
-- Semua id bertipe text supaya data contoh (mis. 'b-byd') dan UUID baru bisa hidup berdampingan.

create table if not exists brands (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  name text not null,
  segment text not null check (segment in ('premium','newenergy','ice')),
  logo_url text, logo_key text, tagline text, accent text,
  visible boolean default true,   -- false = disembunyikan dari website
  sort int default 99,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists cars (
  id text primary key default gen_random_uuid()::text,
  brand_id text references brands(id) on delete cascade,
  slug text unique not null,
  name text not null,
  body_type text, powertrain text,
  price_from bigint, price_note text, tagline text,
  colors jsonb default '[]',    -- [{name, hex, image_url}]
  interior jsonb default '[]',  -- [{title, desc, image_url, tone}]
  specs jsonb default '[]',     -- [{group, label, value}]
  exterior jsonb default '[]',  -- [{title, image_url}]
  published boolean default true,
  sort int default 99,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists consultants (
  id text primary key default gen_random_uuid()::text,
  brand_id text references brands(id) on delete set null,
  name text not null, whatsapp text, area text,
  created_at timestamptz default now(), updated_at timestamptz
);

-- Kontak person untuk menu Kontak dan tombol call to action (WhatsApp).
create table if not exists contacts (
  id text primary key default gen_random_uuid()::text,
  name text not null, role text, photo_url text,
  whatsapp text, phone text, email text,
  brand_id text references brands(id) on delete set null,  -- kosong = untuk semua brand
  in_menu boolean default true, in_cta boolean default false,
  cta_label text, cta_message text,
  active boolean default true, sort int default 99,
  created_at timestamptz default now(), updated_at timestamptz
);

-- Promo per brand untuk beranda (brand_id kosong = promo umum).
create table if not exists promos (
  id text primary key default gen_random_uuid()::text,
  brand_id text references brands(id) on delete cascade,
  car_id text references cars(id) on delete set null,
  title text not null, description text, badge text, image_url text,
  cta_label text, cta_url text,
  start_at timestamptz default now(), end_at timestamptz,
  active boolean default true, sort int default 99,
  created_at timestamptz default now(), updated_at timestamptz
);

-- Tulisan website yang diubah dari Admin > Isi Website. id = kunci (mis. 'home.title1'), 'layout.home' = urutan bagian.
create table if not exists site_content (
  id text primary key,
  value text,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists leads (
  id text primary key default gen_random_uuid()::text,
  name text not null, phone text not null, city text,
  timeline text, payment text, message text,
  car_id text references cars(id) on delete set null,
  brand_id text references brands(id) on delete set null,
  car_name text,
  consultant_id text references consultants(id) on delete set null,
  referrer_article_id text,
  status text default 'baru', notes text,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists articles (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  title text not null,
  excerpt text, content text, cover_url text, category text, author text,
  brands text[] default '{}', segments text[] default '{}', keywords text[] default '{}',
  meta_title text, meta_description text,
  faq jsonb default '[]',
  status text default 'draft' check (status in ('draft','siap','published')),
  publish_at timestamptz,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists keywords (
  id text primary key default gen_random_uuid()::text,
  keyword text unique not null, intent text, cluster text,
  volume int, difficulty int, target_url text,
  created_at timestamptz default now(), updated_at timestamptz
);

-- Data Search Console per artikel per hari (rancangan dari tim SEO).
create table if not exists article_scores (
  id text primary key default gen_random_uuid()::text,
  article_id text references articles(id) on delete cascade,
  checked_at date not null default current_date,
  index_status text, avg_position numeric, impressions int, clicks int, ctr numeric,
  distinct_queries int, top_queries jsonb,
  created_at timestamptz default now(), updated_at timestamptz,
  unique (article_id, checked_at)
);

create table if not exists agent_tasks (
  id text primary key default gen_random_uuid()::text,
  agent_key text not null, title text, output text, status text, cycle bigint, ref text,
  created_at timestamptz default now(), updated_at timestamptz
);

create table if not exists social_posts (
  id text primary key default gen_random_uuid()::text,
  platform text, format text, caption text, scheduled_at timestamptz,
  status text default 'draf', article_id text references articles(id) on delete set null,
  created_at timestamptz default now(), updated_at timestamptz
);

-- Untuk database yang sudah dibuat dengan skema versi lama.
alter table brands add column if not exists visible boolean default true;
alter table brands add column if not exists segments text[] default '{}';  -- showroom tambahan, mis. {newenergy,ice}
alter table cars add column if not exists exterior jsonb default '[]';
alter table cars add column if not exists variants jsonb default '[]';  -- [{name, price}]
alter table cars add column if not exists brochure_url text;

-- ---------- Keamanan (RLS) ----------
-- Pengunjung: boleh baca brand, mobil yang tampil, artikel yang sudah waktunya tayang; boleh kirim leads.
-- Admin: pengguna yang login (buat akun admin di Authentication > Users) boleh semua.
do $$ declare t text; begin
  foreach t in array array['brands','cars','consultants','contacts','promos','site_content','leads','articles','keywords','article_scores','agent_tasks','social_posts'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists admin_all on %I', t);
    execute format('create policy admin_all on %I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

drop policy if exists public_read on brands;
create policy public_read on brands for select to anon using (true);
drop policy if exists public_read on cars;
create policy public_read on cars for select to anon using (published);
drop policy if exists public_read on promos;
create policy public_read on promos for select to anon using (active and (start_at is null or start_at <= now()) and (end_at is null or end_at >= now()));
drop policy if exists public_read on site_content;
create policy public_read on site_content for select to anon using (true);
drop policy if exists public_read on contacts;
create policy public_read on contacts for select to anon using (active);
drop policy if exists public_read on consultants;
create policy public_read on consultants for select to anon using (true);
-- Artikel tayang otomatis: hanya status siap/published DAN jam tayang sudah lewat. Tidak perlu cron.
drop policy if exists public_read on articles;
create policy public_read on articles for select to anon using (status in ('siap','published') and publish_at <= now());
drop policy if exists public_insert on leads;
create policy public_insert on leads for insert to anon with check (status = 'baru');

-- ---------- Storage gambar (logo, foto mobil, eksterior, interior, sampul artikel) ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do update set public = true;
drop policy if exists media_read on storage.objects;
create policy media_read on storage.objects for select to anon, authenticated using (bucket_id = 'media');
drop policy if exists media_write on storage.objects;
create policy media_write on storage.objects for insert to authenticated with check (bucket_id = 'media');
drop policy if exists media_update on storage.objects;
create policy media_update on storage.objects for update to authenticated using (bucket_id = 'media');
drop policy if exists media_delete on storage.objects;
create policy media_delete on storage.objects for delete to authenticated using (bucket_id = 'media');
