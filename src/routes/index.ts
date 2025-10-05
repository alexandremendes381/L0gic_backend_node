import { Router } from 'express';
import userRoutes from './userRoutes';
import authRoutes from './authRoutes';
import numberConfigRoutes from './numberConfigRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/number-config', numberConfigRoutes);

export default router;