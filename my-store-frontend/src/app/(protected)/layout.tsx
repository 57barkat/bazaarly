// app/(protected)/layout.tsx
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

const getCurrentUser = () => ({
  isLoggedIn: true,
  role: 'user', 
});

type Props = { children: ReactNode };

export default function ProtectedLayout({ children }: Props) {
  const user = getCurrentUser();

  if (!user.isLoggedIn) {
    redirect('/login');
  }

  return <>{children}</>; 
}
