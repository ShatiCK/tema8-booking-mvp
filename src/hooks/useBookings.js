import { useCallback, useEffect, useState } from 'react';
import { getBookings } from '../api/bookingsApi';
import { initialBookings } from '../data/mockData';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { mapSupabaseBookingToUiBooking } from '../utils/bookingDateUtils';

export default function useBookings(user, authLoading) {
  const [bookings, setBookings] = useState(() => (isSupabaseConfigured ? [] : initialBookings));
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState('');

  const refreshBookings = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setBookings(initialBookings);
      setLoading(false);
      return { data: initialBookings, error: null };
    }

    if (authLoading) {
      setLoading(true);
      return { data: null, error: null };
    }

    if (!user) {
      setBookings(initialBookings);
      setError('');
      setLoading(false);
      return { data: initialBookings, error: null };
    }

    setLoading(true);
    const { data, error: bookingsError } = await getBookings();

    if (bookingsError) {
      setBookings(initialBookings);
      setError(bookingsError.message);
      setLoading(false);
      return { data: initialBookings, error: bookingsError };
    }

    const uiBookings = (data ?? []).map(mapSupabaseBookingToUiBooking).filter(Boolean);
    console.log('Supabase bookings loaded:', data?.length ?? 0, 'mapped:', uiBookings.length);
    setBookings(uiBookings);
    setError('');
    setLoading(false);

    return { data: uiBookings, error: null };
  }, [authLoading, user]);

  useEffect(() => {
    refreshBookings();
  }, [refreshBookings]);

  return {
    bookings,
    loading,
    error,
    refreshBookings,
  };
}
