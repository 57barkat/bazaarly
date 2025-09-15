'use client';

import { Provider, useDispatch } from 'react-redux';
import { store, AppDispatch } from '@/store/store';
import { useEffect, useState } from 'react';
import { fetchUser } from '@/features/auth/authSlice';

function InitAuth({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        await dispatch(fetchUser()).unwrap();
      } catch {
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <InitAuth>{children}</InitAuth>
    </Provider>
  );
}
