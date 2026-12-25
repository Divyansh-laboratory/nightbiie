-- NightBite v2 — Supabase Postgres schema
-- Run this in your Supabase project's SQL Editor (https://app.supabase.com/project/_/sql).
-- Requires the Supabase project provisioned through the Vercel integration ("supabase-pink-flower").
-- The Vercel integration exposes SUPABASE_URL and SUPABASE_ANON_KEY as build-time env vars.
-- The `anon` role is used by the Next.js API routes via @supabase/supabase-js.

-- 1. Tables

CREATE TABLE IF NOT EXISTS bakeries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  area TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS items (
  id TEXT PRIMARY KEY,
  bakery_id TEXT NOT NULL REFERENCES bakeries(id),
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  pickup_time TEXT NOT NULL,
  delivery_available BOOLEAN NOT NULL DEFAULT false,
  category TEXT NOT NULL DEFAULT 'Bakery',
  is_collected BOOLEAN NOT NULL DEFAULT false,
  active BOOLEAN NOT NULL DEFAULT true,
  is_archived BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL REFERENCES items(id),
  code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'reserved',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS waitlist (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  role TEXT NOT NULL,
  business_name TEXT,
  location TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Indexes for common lookups

CREATE INDEX IF NOT EXISTS idx_items_bakery_id ON items(bakery_id);
CREATE INDEX IF NOT EXISTS idx_items_active ON items(active, is_archived);
CREATE INDEX IF NOT EXISTS idx_reservations_item_id ON reservations(item_id);
CREATE INDEX IF NOT EXISTS idx_reservations_code ON reservations(code);
CREATE INDEX IF NOT EXISTS idx_waitlist_location ON waitlist(location);

-- 3. Row-Level Security policies
-- Enabled on every table. The public `anon` role (used by the Next.js routes) is
-- granted full CRUD on items/reservations/waitlist since NightBite is a public
-- bakery-order pilot with no user accounts. Bakeries are read-only for anon,
-- writeable only by the service role (admin approval flow).

ALTER TABLE bakeries ENABLE ROW LEVEL SECURITY;
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Bakeries: anon can read approved bakeries only
CREATE POLICY "Anon can read approved bakeries" ON bakeries
  FOR SELECT USING (approved = true);

-- Items: anon can read active, non-archived items
CREATE POLICY "Anon can read active items" ON items
  FOR SELECT USING (active = true AND is_archived = false);

-- Reservations: anon can read all reservations, insert new ones
CREATE POLICY "Anon can read reservations" ON reservations
  FOR SELECT USING (true);
CREATE POLICY "Anon can insert reservations" ON reservations
  FOR INSERT WITH CHECK (true);

-- Waitlist: anon can read all, insert new submissions
CREATE POLICY "Anon can read waitlist" ON waitlist
  FOR SELECT USING (true);
CREATE POLICY "Anon can insert waitlist" ON waitlist
  FOR INSERT WITH CHECK (true);

-- Admin users: no anon access (service role only)
CREATE POLICY "No anon access to admin_users" ON admin_users
  FOR ALL USING (false);

-- 4. Grant access to the public anon role

GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON bakeries TO anon;
GRANT SELECT ON items TO anon;
GRANT ALL ON reservations TO anon;
GRANT ALL ON waitlist TO anon;

-- Seed data (demo bakery + sample items) — safe to re-run; idempotent via ON CONFLICT

INSERT INTO bakeries (id, name, phone, area, approved)
VALUES ('demo-bakery-1', 'Sample Demo Bakery (Ghaziabad)', '0000000000', 'Demo Area', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, category)
VALUES
  ('demo-item-1', 'demo-bakery-1', 'Sample Cardamom Bun', 45, 6, '11:10 PM', 'Bakery'),
  ('demo-item-2', 'demo-bakery-1', 'Sample Butter Croissant', 35, 4, '11:20 PM', 'Bakery'),
  ('demo-item-3', 'demo-bakery-1', 'Sample Choco Cookie', 30, 2, '11:15 PM', 'Dessert')
ON CONFLICT (id) DO NOTHING;
