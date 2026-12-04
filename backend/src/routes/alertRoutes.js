import { Router } from 'express';
import { getAlerts, markRead, markAllRead } from '../controllers/alertController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.get('/', getAlerts);
router.put('/read-all', markAllRead);
router.put('/:alertId/read', markRead);

export default router;
