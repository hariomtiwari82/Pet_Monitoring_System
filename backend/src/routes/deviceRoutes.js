import { Router } from 'express';
import { getDevice, registerDevice, dispenseFood, dispenseWater, getCommands } from '../controllers/deviceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/:deviceId', getDevice);
router.post('/register', registerDevice);

export default router;
