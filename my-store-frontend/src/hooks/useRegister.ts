'use client';

import { AppDispatch, RootState } from '@/store/store';
import { register } from '@/features/register/registerSlice';
import { RegisterFields } from '@/features/register/types';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

export const useRegister = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((state: RootState) => state.register);
  const router = useRouter();

  const handleRegister = async (data: RegisterFields) => {
    const dataWithRole = { ...data, role: 'user' };
    const result = await dispatch(register(dataWithRole));
    if (register.fulfilled.match(result)) {
      router.push('/login');
    }
  };

  return { handleRegister, status, error };
};
