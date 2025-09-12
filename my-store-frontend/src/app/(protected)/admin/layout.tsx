import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

const getCurrentUser = () => ({
  isLoggedIn: true,
  role: 'admin', 
});

type Props = { children: ReactNode };

export default function AdminLayout({ children }: Props) {
  const user = getCurrentUser();

  if (!user.isLoggedIn) {
    redirect('/login'); 
  }

  if (user.role !== 'admin' && user.role !== 'superAdmin') {
    redirect('/'); 
  }

  return <>{children}</>;
}
