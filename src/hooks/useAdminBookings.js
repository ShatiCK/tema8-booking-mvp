import { useEffect, useState } from 'react';
import { getAllBookings } from '../api/bookingsApi';

export default function useAdminBookings(isAdmin) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      if (!isAdmin) {
        setBookings([]);
        setError('');
        setLoading(false);
        return;
      }

      setLoading(true);
      const { data, error: bookingsError } = await getAllBookings();

      if (!active) {
        return;
      }

      if (bookingsError) {
        setBookings([]);
        setError(bookingsError.message);
      } else {
        setBookings(data ?? []);
        setError('');
      }

      setLoading(false);
    }

    loadBookings();

    return () => {
      active = false;
    };
  }, [isAdmin]);

  return {
    bookings,
    loading,
    error,
  };
}
