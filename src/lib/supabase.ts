import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Public client configuration for the classifieds backend.
// The anon key is safe to ship in client code: row level security on the
// `classifieds` table allows public reads and restricts writes to the
// signed-in admin account.
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://sxgizvpcuocimiuppqjs.supabase.co";

const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN4Z2l6dnBjdW9jaW1pdXBwcWpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ4NTAwNTUsImV4cCI6MjExMDQyNjA1NX0.81Aa0jtmNgvk5hxtsHbCdJsytAvqsoysbF_KxRMWifA";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return client;
}
