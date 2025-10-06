import { Router } from 'express';
import { LeadController } from '../controllers/leadController';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const leadController = new LeadController();

router.post('/', leadController.createLead);
router.get('/search', authenticateToken, leadController.searchLeads);
router.get('/', authenticateToken, leadController.getAllLeads);
router.get('/:id', authenticateToken, leadController.getLeadById);
router.put('/:id', authenticateToken, leadController.updateLead);
router.delete('/:id', authenticateToken, leadController.deleteLead);

export default router;