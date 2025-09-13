'use client';

import Form from '@/components/forms/Form';
import { useRegisterForm } from '@/hooks/useRegisterForm';

export default function RegisterPage() {
  const { formConfig, error, storeNote } = useRegisterForm();

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <Form {...formConfig} />
      {error && <p className="text-red-500 mt-2">{error}</p>}
      {storeNote}
    </div>
  );
}
