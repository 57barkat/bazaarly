import { ReactNode } from 'react';
import ProtectedRoute from '@/pages/ProtectedRoute';

type Props = { children: ReactNode };

export default function SuperAdminLayout({ children }: Props) {
  return <ProtectedRoute allowedRoles={['superAdmin']}>{children}</ProtectedRoute>;
}
