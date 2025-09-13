import { ReactNode } from 'react';
import ProtectedRoute from '@/pages/ProtectedRoute';
import { Providers } from '../providers';

type Props = { children: ReactNode };

export default function ProtectedLayout({ children }: Props) {
  return (
    <>
      <ProtectedRoute>{children}</ProtectedRoute>
    </>
  );
}
