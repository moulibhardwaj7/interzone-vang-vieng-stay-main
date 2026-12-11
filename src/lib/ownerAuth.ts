import { supabase } from "./supabase";

export async function signInOwner(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;

  const { data: profile, error: profileError } = await supabase
    .from("owner_profiles")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (profileError || !profile) {
    await supabase.auth.signOut();
    throw new Error("This account is not authorized for the owner dashboard.");
  }

  return data.user;
}

export async function getCurrentOwner() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;

  const { data: profile } = await supabase
    .from("owner_profiles")
    .select("user_id, email")
    .eq("user_id", session.user.id)
    .maybeSingle();

  return profile ? session.user : null;
}

export async function signOutOwner() {
  await supabase.auth.signOut();
}
