import { Router } from 'express';
import { LayoutConfigController } from '../controllers/layoutConfigController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const layoutConfigController = new LayoutConfigController();

router.get('/', layoutConfigController.getLayoutConfig.bind(layoutConfigController));
router.patch('/', authenticateToken, layoutConfigController.updateLayoutConfig.bind(layoutConfigController));

export default router;