/*
 * Name: 
 * Date: November 18, 2026
 * Description: Supabase client placeholder. Connect this after env keys are added.
 * Input: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * Processing: create a browser/server client
 * Output: supabase client for movies CRUD
 */

import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);


