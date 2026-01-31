import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseKey) {
  // We won't throw error here to allow build even without envs,
  // but service calls will fail if not set.
  console.warn(
    "Supabase URL or Key is missing. Please check your .env.local file.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
