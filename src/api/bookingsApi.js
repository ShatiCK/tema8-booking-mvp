import { getSupabaseConfigError, supabase } from '../lib/supabaseClient';

export async function getBookings() {
  if (!supabase) {
    return { data: [], error: getSupabaseConfigError() };
  }

  return supabase.from('bookings').select('*').order('day', { ascending: true }).order('time', { ascending: true });
}

export async function createBooking(booking) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.from('bookings').insert(booking).select().single();
}

export async function cancelBooking(id) {
  if (!supabase) {
    return { data: null, error: getSupabaseConfigError() };
  }

  return supabase.from('bookings').delete().eq('id', id).select().single();
}
