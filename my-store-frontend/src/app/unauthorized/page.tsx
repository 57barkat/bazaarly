'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function UnauthorizedPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">🚫 Unauthorized</h1>
        <p className="text-lg">You do not have permission to access this page.</p>
        <p className="mt-2 text-gray-500">Redirecting...</p>
      </div>
    </div>
  );
}
