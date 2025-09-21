import { Router } from 'express';
import * as adminController from '../modules/technitions(admin)/admin.controller';

const router = Router();

router.post('/', adminController.createTechnician);
router.get('/', adminController.getAllTechnicians);
router.get('/:id', adminController.getTechnician);
router.put('/:id', adminController.updateTechnician);
router.delete('/:id', adminController.deleteTechnician);

export default router;
