import { prisma } from '../../utils/prisma';
import { CreateUserDTO } from './user.types';

export const create = async (data: CreateUserDTO) => {
  return prisma.user.create({ data });
};

export const findByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};
export const FindRole = async(role : string)=>{
  return prisma.user.findFirst({where :{role}})
}
