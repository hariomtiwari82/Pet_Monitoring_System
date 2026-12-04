import { Router } from 'express';
import { getHealth, getHealthToday } from '../controllers/healthController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.get('/', getHealth);
router.get('/today', getHealthToday);

export default router;
