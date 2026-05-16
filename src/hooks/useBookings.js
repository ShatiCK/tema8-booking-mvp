import { useEffect, useState } from 'react';
import { getBookings } from '../api/bookingsApi';
import { initialBookings } from '../data/mockData';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { mapSupabaseBookingToUiBooking } from '../utils/bookingDateUtils';

export default function useBookings(user, authLoading) {
  const [bookings, setBookings] = useState(() => (isSupabaseConfigured ? [] : initialBookings));
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      if (!isSupabaseConfigured) {
        setBookings(initialBookings);
        setLoading(false);
        return;
      }

      if (authLoading) {
        setLoading(true);
        return;
      }

      if (!user) {
        setBookings(initialBookings);
        setError('');
        setLoading(false);
        return;
      }

      const { data, error: bookingsError } = await getBookings();

      if (!active) {
        return;
      }

      if (bookingsError) {
        setBookings(initialBookings);
        setError(bookingsError.message);
      } else {
        const uiBookings = (data ?? []).map(mapSupabaseBookingToUiBooking).filter(Boolean);
        console.log('Supabase bookings loaded:', data?.length ?? 0, 'mapped:', uiBookings.length);
        setBookings(uiBookings);
        setError('');
      }

      setLoading(false);
    }

    loadBookings();

    return () => {
      active = false;
    };
  }, [authLoading, user]);

  return {
    bookings,
    loading,
    error,
  };
}
