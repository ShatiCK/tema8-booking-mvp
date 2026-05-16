import { useEffect, useState } from 'react';
import { getCurrentProfile, updateCurrentProfile } from '../api/profileApi';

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

  async function updateProfile(updates) {
    if (!user) {
      const authError = new Error('Войдите в аккаунт, чтобы обновить профиль.');
      setError(authError.message);
      return { data: null, error: authError };
    }

    setLoading(true);
    const { data, error: updateError } = await updateCurrentProfile(user.id, updates);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return { data: null, error: updateError };
    }

    setProfile(data);
    setError('');
    setLoading(false);

    return { data, error: null };
  }

  return {
    profile,
    loading,
    error,
    isAdmin: profile?.role === 'admin',
    updateProfile,
  };
}
