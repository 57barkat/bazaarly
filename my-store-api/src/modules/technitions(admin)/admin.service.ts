import * as adminRepository from './admin.repository';
import { CreateTechnicianProfileDTO, UpdateTechnicianProfileDTO } from './admin.types';

export const createTechnician = async (data: CreateTechnicianProfileDTO) => {
  return adminRepository.createTechnicianProfile(data);
};

export const updateTechnician = async (id: string, data: UpdateTechnicianProfileDTO) => {
  return adminRepository.updateTechnicianProfile(id, data);
};

export const getTechnicianById = async (id: string) => {
  const profile = await adminRepository.getTechnicianProfileById(id);
  if (!profile) throw new Error('Technician not found');
  return profile;
};

export const getAllTechnicians = async () => {
  return adminRepository.getAllTechnicianProfiles();
};

export const deleteTechnician = async (id: string) => {
  return adminRepository.deleteTechnicianProfile(id);
};
