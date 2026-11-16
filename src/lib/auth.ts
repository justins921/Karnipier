import { getSupabase } from "./supabase";

// Admin auth is backed by Supabase Auth. Only the site owner's account can
// sign in, and row level security on the `classifieds` table is what
// actually gates writes; this module just manages the session.
export async function login(email: string, password: string): Promise<boolean> {
  const { error } = await getSupabase().auth.signInWithPassword({
    email,
    password,
  });
  return !error;
}

export async function logout(): Promise<void> {
  await getSupabase().auth.signOut();
}

export async function isAuthenticated(): Promise<boolean> {
  const { data } = await getSupabase().auth.getSession();
  return !!data.session;
}
