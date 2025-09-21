import { prisma } from '../../utils/prisma';
import { CreateUserDTO } from './user.types';
import { Role } from '@prisma/client';

export const create = async (data: CreateUserDTO) => {
  return prisma.user.create({
    data: {
      ...data,
    },
  });
};

export const findByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

export const findByRole = async (role: Role) => {
  return prisma.user.findFirst({ where: { role } });
};
