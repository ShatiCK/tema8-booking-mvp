import { useCallback, useEffect, useState } from 'react';
import { cancelBooking, getAllBookings } from '../api/bookingsApi';

export default function useAdminBookings(isAdmin) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refreshAdminBookings = useCallback(async () => {
    if (!isAdmin) {
      setBookings([]);
      setError('');
      setLoading(false);
      return { data: [], error: null };
    }

    setLoading(true);
    const { data, error: bookingsError } = await getAllBookings();

    if (bookingsError) {
      setBookings([]);
      setError(bookingsError.message);
      setLoading(false);
      return { data: [], error: bookingsError };
    }

    setBookings(data ?? []);
    setError('');
    setLoading(false);

    return { data: data ?? [], error: null };
  }, [isAdmin]);

  useEffect(() => {
    refreshAdminBookings();
  }, [refreshAdminBookings]);

  async function cancelAdminBooking(bookingId) {
    const { data, error: cancelError } = await cancelBooking(bookingId);

    if (cancelError) {
      return { data: null, error: cancelError };
    }

    await refreshAdminBookings();

    return { data, error: null };
  }

  return {
    adminBookings: bookings,
    bookings,
    loading,
    error,
    refreshAdminBookings,
    cancelAdminBooking,
  };
}
