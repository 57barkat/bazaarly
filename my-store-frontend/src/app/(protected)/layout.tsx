import { ReactNode } from 'react';
import ProtectedRoute from '@/pages/ProtectedRoute';

type Props = { children: ReactNode };

export default function ProtectedLayout({ children }: Props) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
