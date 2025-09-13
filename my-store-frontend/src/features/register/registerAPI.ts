import axiosInstance from '@/lib/axiosInstance';
import { RegisterFields, RegisterResponse } from './types';

export const registerAPI = async (fields: RegisterFields) => {
  const response = await axiosInstance.post<RegisterResponse>('/users/register', fields);
  return response.data;
};
