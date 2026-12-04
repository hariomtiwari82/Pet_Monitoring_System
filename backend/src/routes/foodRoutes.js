import { Router } from 'express';
import { getFoodLogs, addFoodLog } from '../controllers/foodController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.route('/').get(getFoodLogs).post(addFoodLog);

export default router;
