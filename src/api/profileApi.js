import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getCurrentProfile(userId) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase
    .from('profiles')
    .select('id, full_name, role, created_at, updated_at')
    .eq('id', userId)
    .single();
}
