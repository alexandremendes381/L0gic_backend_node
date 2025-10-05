import { Router } from 'express';
import userRoutes from './userRoutes';
import authRoutes from './authRoutes';
import layoutConfigRoutes from './layoutConfigRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/layout-config', layoutConfigRoutes);

export default router;