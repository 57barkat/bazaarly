import { Request, Response } from 'express';
import * as userService from './user.service';
import { Role } from '@prisma/client';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (role && !Object.values(Role).includes(role)) {
      return res
        .status(400)
        .json({ message: `Invalid role. Must be one of: ${Object.values(Role).join(', ')}` });
    }

    const existing = await userService.getUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = await userService.createUser({
      name,
      email,
      password,
      role: role || Role.CUSTOMER,
    });

    res.status(201).json({
      user,
      message: 'User registered successfully',
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
