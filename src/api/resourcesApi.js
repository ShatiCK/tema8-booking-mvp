import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getResources() {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  return supabase.from('resources').select('*').eq('is_active', true).order('name', { ascending: true });
}

export async function createResource(resource) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.from('resources').insert(resource).select().single();
}

export async function updateResource(id, updates) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.from('resources').update(updates).eq('id', id).select().single();
}
