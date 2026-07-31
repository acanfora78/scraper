import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * Client-side Supabase instance. Predisposto: le chiavi reali vanno in
 * `.env.local` (vedi `.env.example`). Finché non sono configurate, le
 * chiamate falliscono in modo controllato invece di rompere il build.
 */
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export type Booking = {
  id: string;
  court_id: number;
  date: string;
  start_time: string;
  duration_minutes: number;
  player_name: string;
  player_email: string;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
};
