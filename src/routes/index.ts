import { Router } from 'express';
import leadRoutes from './leadRoutes';
import authRoutes from './authRoutes';
import layoutConfigRoutes from './layoutConfigRoutes';

const router = Router();

router.use('/leads', leadRoutes);
router.use('/auth', authRoutes);
router.use('/layout-config', layoutConfigRoutes);

export default router;