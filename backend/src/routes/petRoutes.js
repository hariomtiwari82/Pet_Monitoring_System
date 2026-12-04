import { Router } from 'express';
import { createPet, getPets, getPet, updatePet, deletePet, verifyCollar } from '../controllers/petController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.route('/').get(getPets).post(createPet);
// verify must come BEFORE /:id to avoid being caught as a param
router.get('/verify/:collarId', verifyCollar);
router.route('/:id').get(getPet).put(updatePet).delete(deletePet);

export default router;
