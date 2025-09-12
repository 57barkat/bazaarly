import { Router } from 'express';
import { registerUser } from '../modules/users/user.controller';

const router = Router();

 
router.post('/register', registerUser);

export default router;
