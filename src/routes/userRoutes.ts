import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const userController = new UserController();

// Todas as rotas de usuários agora requerem autenticação JWT
// Para criação de novos usuários, use o endpoint /api/auth/register
router.post('/', authenticateToken, userController.createUser);
router.get('/search', authenticateToken, userController.searchUsers);
router.get('/', authenticateToken, userController.getAllUsers);
router.get('/:id', authenticateToken, userController.getUserById);
router.put('/:id', authenticateToken, userController.updateUser);
router.delete('/:id', authenticateToken, userController.deleteUser);

export default router;