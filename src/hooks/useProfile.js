import { useEffect, useState } from 'react';
import { getCurrentProfile } from '../api/profileApi';

export default function useProfile(user) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user) {
        setProfile(null);
        setError('');
        setLoading(false);
        return;
      }

      setLoading(true);
      const { data, error: profileError } = await getCurrentProfile(user.id);

      if (!active) {
        return;
      }

      if (profileError) {
        setProfile(null);
        setError(profileError.message);
      } else {
        setProfile(data);
        setError('');
      }

      setLoading(false);
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  return {
    profile,
    loading,
    error,
    isAdmin: profile?.role === 'admin',
  };
}
