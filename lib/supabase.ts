/*
  Student Name: Minyan Liu
  Date: November 29, 2026

  Program: Supabase client for the IMR movie portal.
  This module creates one browser client used by MoviePortal, /login, and
  /add. The URL is the project address. The second value is the publishable
  (anon) key from the Supabase dashboard.  Row Level Security still
  blocks writes unless the user is signed in.

  Input: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  from .env.local (and from Vercel for the deployed site).
  Processing: createClient builds a client that can select movies and use
  email/password auth.
  Output: a named supabase export imported by the client pages.
*/

"use client";

import { createClient } from "@supabase/supabase-js";

// PART 1 — public project URL and publishable key (not the secret key)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
