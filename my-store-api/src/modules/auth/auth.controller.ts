import { Request, Response } from 'express';
import * as authService from './auth.service';
import { getCookieOptions } from '../../utils/cookieOptions';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await authService.login(email, password);

    res.cookie('token', token, getCookieOptions());
    res.json({ user });
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie('token', getCookieOptions());
  res.json({ message: 'Logged out' });
};

export const me = (req: Request, res: Response) => {
  const user = (req as any).user;
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  res.status(200).json({ user });
};
