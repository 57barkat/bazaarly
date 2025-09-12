import bcrypt from 'bcrypt';
import * as userRepository from './user.repository';
import { CreateUserDTO } from './user.types';

export const createUser = async (data: CreateUserDTO) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return userRepository.create({
    ...data,
    password: hashedPassword,
    role: data.role || 'user',
  });
};

export const getUserByEmail = async (email: string) => {
  return userRepository.findByEmail(email);
};
