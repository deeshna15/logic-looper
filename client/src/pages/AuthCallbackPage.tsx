import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/userSlice';
import { saveUser } from '@/services/persistenceService';

const API_BASE = '/api';

export function AuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const error = searchParams.get('error');
    if (error) {
      setStatus('error');
      return;
    }

    async function checkAuth() {
      try {
        const res = await fetch(`${API_BASE}/auth/me`, { credentials: 'include' });
        if (!res.ok) {
          setStatus('error');
          return;
        }
        const user = await res.json();
        dispatch(setUser(user));
        saveUser({
          id: user.id,
          email: user.email,
          isGuest: false,
          streakCount: user.streakCount ?? 0,
          lastPlayed: user.lastPlayed,
          totalPoints: user.totalPoints ?? 0,
        });
        setStatus('success');
        navigate('/', { replace: true });
      } catch {
        setStatus('error');
      }
    }

    checkAuth();
  }, [dispatch, navigate, searchParams]);

  if (status === 'loading') {
    return (
      <div className="max-w-sm mx-auto text-center py-16">
        <p className="text-slate-400">Completing sign in...</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="max-w-sm mx-auto text-center space-y-4">
        <p className="text-amber-400">Sign in failed. Please try again.</p>
        <button
          onClick={() => navigate('/auth')}
          className="text-primary-400 hover:underline"
        >
          Back to sign in
        </button>
      </div>
    );
  }

  return null;
}
