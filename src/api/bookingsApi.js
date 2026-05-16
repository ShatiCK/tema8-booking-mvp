import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getBookings() {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  return supabase
    .from('bookings')
    .select('*, profiles(id, full_name, display_name, person_type, group_name, position, role)')
    .eq('status', 'active')
    .order('starts_at', { ascending: true });
}

export async function getAllBookings() {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  const result = await supabase
    .from('bookings')
    .select(
      'id, resource_id, user_id, title, purpose, starts_at, ends_at, status, created_at, updated_at, resources(name, type, location), profiles(id, full_name, display_name, person_type, group_name, position, role)',
    )
    .order('starts_at', { ascending: false });

  if (!result.error) {
    return result;
  }

  return supabase
    .from('bookings')
    .select('id, resource_id, user_id, title, purpose, starts_at, ends_at, status, created_at, updated_at')
    .order('starts_at', { ascending: false });
}

export async function createBooking({ resourceId, userId, title, purpose, startsAt, endsAt }) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase
    .from('bookings')
    .insert({
      resource_id: resourceId,
      user_id: userId,
      title,
      purpose,
      starts_at: startsAt,
      ends_at: endsAt,
      status: 'active',
    })
    .select()
    .single();
}

export async function cancelBooking(id) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase
    .from('bookings')
    .update({
      status: 'cancelled',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
}
