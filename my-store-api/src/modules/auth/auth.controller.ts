import { Request, Response } from 'express';
import * as authService from './auth.service';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await authService.login(email, password);

    res.json({ token, user });  
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};

