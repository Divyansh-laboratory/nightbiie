import { createClient, SupabaseClient } from "@supabase/supabase-js";

let supabase: SupabaseClient | null = null;

export function getDb(): SupabaseClient {
  if (supabase) return supabase;

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables");
  }

  supabase = createClient(url, key, {
    auth: {
      persistSession: false,
    },
  });

  return supabase;
}

/**
 * SQL for Supabase SQL Editor (Postgres):
 *
 * CREATE TABLE bakeries (
 *   id TEXT PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   phone TEXT NOT NULL,
 *   area TEXT NOT NULL,
 *   approved BOOLEAN NOT NULL DEFAULT false,
 *   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
 * );
 *
 * CREATE TABLE items (
 *   id TEXT PRIMARY KEY,
 *   bakery_id TEXT NOT NULL REFERENCES bakeries(id),
 *   name TEXT NOT NULL,
 *   price INTEGER NOT NULL,
 *   quantity INTEGER NOT NULL,
 *   pickup_time TEXT NOT NULL,
 *   delivery_available BOOLEAN NOT NULL DEFAULT false,
 *   category TEXT NOT NULL DEFAULT 'Bakery',
 *   is_collected BOOLEAN NOT NULL DEFAULT false,
 *   active BOOLEAN NOT NULL DEFAULT true,
 *   is_archived BOOLEAN NOT NULL DEFAULT false,
 *   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
 * );
 *
 * CREATE TABLE reservations (
 *   id TEXT PRIMARY KEY,
 *   item_id TEXT NOT NULL REFERENCES items(id),
 *   code TEXT NOT NULL UNIQUE,
 *   customer_name TEXT NOT NULL,
 *   customer_phone TEXT NOT NULL,
 *   status TEXT NOT NULL DEFAULT 'reserved',
 *   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
 * );
 *
 * CREATE TABLE waitlist (
 *   id TEXT PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   email TEXT,
 *   role TEXT NOT NULL,
 *   business_name TEXT,
 *   location TEXT NOT NULL,
 *   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
 * );
 *
 * CREATE TABLE admin_users (
 *   id TEXT PRIMARY KEY,
 *   username TEXT NOT NULL UNIQUE,
 *   password_hash TEXT NOT NULL,
 *   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
 * );
 */
