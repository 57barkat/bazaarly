import { Request, Response } from 'express';
import * as adminService from './admin.service';

export const createTechnician = async (req: Request, res: Response) => {
  try {
    const technician = await adminService.createTechnician(req.body);
    res.status(201).json(technician);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const updateTechnician = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const technician = await adminService.updateTechnician(id, req.body);
    res.json(technician);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getTechnician = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const technician = await adminService.getTechnicianById(id);

    if (!technician) {
      return res.status(404).json({ message: 'Technician not found' });
    }
    const { password, ...safeUser } = technician.user;

    const safeTechnician = {
      ...technician,
      user: safeUser,
    };

    res.json(safeTechnician);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllTechnicians = async (req: Request, res: Response) => {
  try {
    const technicians = await adminService.getAllTechnicians();

    const safeTechnicians = technicians.map((tech: any) => {
      const { password, ...rest } = tech.user;
      return {
        ...tech,
        user: rest,
      };
    });

    res.json(safeTechnicians);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteTechnician = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await adminService.deleteTechnician(id);
    res.json({ message: 'Technician deleted successfully' });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
