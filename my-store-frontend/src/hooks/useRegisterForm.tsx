import { RegisterFields } from '@/features/register/types';
import { useRegister } from './useRegister';
import ContactNote from '@/components/ContactNote/ContactNote';
import React from 'react';
import Link from 'next/link';

export const useRegisterForm = () => {
  const { handleRegister, status, error } = useRegister();

  const formConfig = {
    title: 'Sign Up',
    buttonText: status === 'loading' ? 'Registering...' : 'Register',
    fields: [
      {
        name: 'name',
        type: 'text',
        placeholder: 'Enter your name',
        validation: {
          required: 'Name is required',
          minLength: { value: 2, message: 'Name must be at least 2 characters' },
        },
      },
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
      {
        name: 'role',
        type: 'text',
        value: 'CUSTOMER',
        disabled: true,
      },
    ] as { name: keyof RegisterFields; type: string; placeholder: string; validation?: any }[],
    onSubmit: handleRegister,
  };

  const storeNote: React.ReactNode = (
    <div className="text-center mt-2 space-y-1">
      <ContactNote />
      <p className="text-sm text-gray-500">
        Already have an account?{' '}
        <Link href="/login" className="text-blue-500 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );

  return { formConfig, error, storeNote };
};
