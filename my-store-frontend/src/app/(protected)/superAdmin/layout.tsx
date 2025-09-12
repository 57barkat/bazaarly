import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

const getCurrentUser = () => ({
  isLoggedIn: true,
  role: 'superAdmin',
});

type Props = { children: ReactNode };

export default function SuperAdminLayout({ children }: Props) {
  const user = getCurrentUser();

  if (!user.isLoggedIn) {
    redirect('/login');
  }

  if (user.role !== 'superAdmin') {
    redirect('/');  
  }

  return <>{children}</>;
}
