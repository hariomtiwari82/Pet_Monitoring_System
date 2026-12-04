import { Router } from 'express';
import { getActivities, getTodayActivity } from '../controllers/activityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.get('/', getActivities);
router.get('/today', getTodayActivity);

export default router;
