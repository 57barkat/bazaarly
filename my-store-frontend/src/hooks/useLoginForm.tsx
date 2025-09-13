import { LoginFormValues } from '@/types/globalTypesFile';
import { useLogin } from './useLogin';

import Link from 'next/link';

export const useLoginForm = () => {
  const { handleLogin, status, error } = useLogin();

  const formConfig = {
    title: 'Login',
    buttonText: status === 'loading' ? 'Logging in...' : 'Login',
    fields: [
      { name: 'email', type: 'email', placeholder: 'Enter your email' },
      { name: 'password', type: 'password', placeholder: 'Enter your password' },
    ] as { name: keyof LoginFormValues; type: string; placeholder: string }[],
    onSubmit: handleLogin,
  };
  const storeNote: React.ReactNode = (
    <p className="text-sm text-gray-500 text-center mt-2">
      Don’t have an account?{' '}
      <Link href="/register" className="text-blue-500 hover:underline">
        Sign up
      </Link>
    </p>
  );
  return { formConfig, error, storeNote };
};
