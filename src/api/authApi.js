import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function signIn(email, password) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUp(email, password) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.auth.signUp({ email, password });
}

export async function signOut() {
  if (!supabase) {
    return { error: getSupabaseConfigError() };
  }

  return supabase.auth.signOut();
}

export async function getCurrentUser() {
  if (!supabase) {
    return { data: { user: null }, error: getSupabaseConfigError() };
  }

  return supabase.auth.getUser();
}
