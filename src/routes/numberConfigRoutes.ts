import { Router } from 'express';
import { NumberConfigController } from '../controllers/numberConfigController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const numberConfigController = new NumberConfigController();

router.get('/', numberConfigController.getNumberConfig.bind(numberConfigController));
router.patch('/', authenticateToken, numberConfigController.updateNumberConfig.bind(numberConfigController));

export default router;