import { prisma } from '../../utils/prisma';
import { CreateTechnicianProfileDTO, UpdateTechnicianProfileDTO } from './admin.types';

export const createTechnicianProfile = async (data: CreateTechnicianProfileDTO) => {
  return prisma.technicianProfile.create({ data });
};

export const updateTechnicianProfile = async (id: string, data: UpdateTechnicianProfileDTO) => {
  return prisma.technicianProfile.update({
    where: { id },
    data,
  });
};

export const getTechnicianProfileById = async (id: string) => {
  return prisma.technicianProfile.findUnique({
    where: { id },
    include: { user: true },
  });
};

export const getAllTechnicianProfiles = async () => {
  return prisma.technicianProfile.findMany({
    include: { user: true },
  });
};

export const deleteTechnicianProfile = async (id: string) => {
  return prisma.technicianProfile.delete({
    where: { id },
  });
};
