'use client';

import { AppDispatch, RootState } from '@/store/store';
import { login } from '@/features/auth/authSlice';
import { LoginFormValues } from '@/types/globalTypesFile';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

export const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const handleLogin = async (data: LoginFormValues) => {
    const result = await dispatch(login(data));
    if (login.fulfilled.match(result)) {
      router.push('/');
    }
  };

  return { handleLogin, status, error };
};
