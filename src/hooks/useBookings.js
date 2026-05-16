import { useEffect, useState } from 'react';
import { getCurrentUser } from '../api/authApi';
import { getBookings } from '../api/bookingsApi';
import { initialBookings } from '../data/mockData';
import { mapSupabaseBookingToUiBooking } from '../utils/bookingDateUtils';

export default function useBookings() {
  const [bookings, setBookings] = useState(initialBookings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      const { data: userData, error: userError } = await getCurrentUser();

      if (!active) {
        return;
      }

      if (userError || !userData?.user) {
        setBookings(initialBookings);
        setError(userError?.message ?? '');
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
  }, []);

  return {
    bookings,
    loading,
    error,
  };
}
