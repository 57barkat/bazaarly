import { LoginFormValues } from '@/types/globalTypesFile';
import { useLogin } from './useLogin';

import Link from 'next/link';

export const useLoginForm = () => {
  const { handleLogin, status, error } = useLogin();

  const formConfig = {
    title: 'Login',
    buttonText: status === 'loading' ? 'Logging in...' : 'Login',
    fields: [
      {
        name: 'email',
        type: 'email',
        placeholder: 'Enter your email',
        validation: {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email format',
          },
        },
      },
      {
        name: 'password',
        type: 'password',
        placeholder: 'Enter your password',
        validation: {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Password must be at least 6 characters',
          },
        },
      },
    ] as { name: keyof LoginFormValues; type: string; placeholder: string; validation?: any }[],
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

  let errorMessage: string | null = null;
  if (typeof error === 'string') {
    errorMessage = error;
  } else if (error && typeof error === 'object' && 'message' in error) {
    errorMessage = (error as { message: string }).message;
  }

  return { formConfig, error: errorMessage, storeNote };
};
