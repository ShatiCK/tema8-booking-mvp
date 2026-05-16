import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getBookings() {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  return supabase
    .from('bookings')
    .select('*, profiles(full_name)')
    .eq('status', 'active')
    .order('starts_at', { ascending: true });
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
