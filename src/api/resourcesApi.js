import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getResources({ includeInactive = false } = {}) {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  let query = supabase.from('resources').select('*').order('name', { ascending: true });

  if (!includeInactive) {
    query = query.eq('is_active', true);
  }

  return query;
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
