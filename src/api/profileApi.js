import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

const profileSelect = 'id, full_name, display_name, person_type, group_name, position, role, created_at, updated_at';
const allowedPersonTypes = ['student', 'teacher', 'staff'];

export async function getCurrentProfile(userId) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase
    .from('profiles')
    .select(profileSelect)
    .eq('id', userId)
    .single();
}

export async function updateCurrentProfile(userId, updates) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  const personType = allowedPersonTypes.includes(updates.person_type) ? updates.person_type : 'student';
  const safeUpdates = {
    display_name: updates.display_name?.trim() || null,
    person_type: personType,
    group_name: updates.group_name?.trim() || null,
    position: updates.position?.trim() || null,
  };

  return supabase
    .from('profiles')
    .update(safeUpdates)
    .eq('id', userId)
    .select(profileSelect)
    .single();
}
