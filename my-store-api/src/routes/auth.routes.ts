import { Router } from 'express';
import { login, logout, me } from '../modules/auth/auth.controller';
import { authMiddleware } from '../modules/auth/auth.middleware';

const router = Router();

router.post('/login', login);
router.post('/logout', authMiddleware, logout);
router.get('/me', authMiddleware, me);

export default router;
