import { Router } from 'express';
import { getWaterLogs, addWaterLog } from '../controllers/waterController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.route('/').get(getWaterLogs).post(addWaterLog);

export default router;
