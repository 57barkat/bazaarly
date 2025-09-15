import { ReactNode } from 'react';
import ProtectedRoute from '@/pages/ProtectedRoute';

type Props = { children: ReactNode };

export default function AdminLayout({ children }: Props) {
  return <ProtectedRoute allowedRoles={['admin']}>{children}</ProtectedRoute>;
}
