import { Router } from 'express';
import userRoutes from './user.routes';
import authRoutes from './auth.routes';
import { authMiddleware } from '../modules/auth/auth.middleware';
import technitionsRoutes from './technitions(admin).routes';

const router = Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/technicians', authMiddleware, technitionsRoutes);

export default router;
