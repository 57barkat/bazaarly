'use client';

import Form from '@/components/forms/Form';
import { useLoginForm } from '@/hooks/useLoginForm';

export default function LoginPage() {
  const { formConfig, error, storeNote } = useLoginForm();

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <h1 className="text-3xl font-bold text-gray-700 mb-4">Welcome Back</h1>
      <Form {...formConfig} />
      {error && <p className="text-red-500 mt-2">{error}</p>}
      {storeNote}
    </div>
  );
}
