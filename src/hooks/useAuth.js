import { useEffect, useState } from 'react';
import { getCurrentUser, signIn, signOut, signUp } from '../api/authApi';

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const { data } = await getCurrentUser();
      if (active) {
        setUser(data?.user ?? null);
        setLoading(false);
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  async function handleSignIn(email, password) {
    setLoading(true);
    setError('');

    const { data, error: authError } = await signIn(email, password);

    if (authError) {
      setError(authError.message);
    } else {
      setUser(data?.user ?? null);
    }

    setLoading(false);
  }

  async function handleSignUp(email, password) {
    setLoading(true);
    setError('');

    const { data, error: authError } = await signUp(email, password);

    if (authError) {
      setError(authError.message);
    } else {
      setUser(data?.user ?? null);
    }

    setLoading(false);
  }

  async function handleSignOut() {
    setLoading(true);
    setError('');

    const { error: authError } = await signOut();

    if (authError) {
      setError(authError.message);
    } else {
      setUser(null);
    }

    setLoading(false);
  }

  return {
    user,
    loading,
    error,
    signIn: handleSignIn,
    signUp: handleSignUp,
    signOut: handleSignOut,
  };
}
