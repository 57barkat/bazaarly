'use client';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/store/store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, status } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  if (status === 'loading') return <div>Loading...</div>;

  if (!user) {
    router.replace('/login');
    return null;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    router.replace('/unauthorized');
    return null;
  }

  return <>{children}</>;
}
