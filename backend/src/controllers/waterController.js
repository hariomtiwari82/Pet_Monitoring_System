import WaterLog from '../models/WaterLog.js';
import Pet from '../models/Pet.js';

const ownerCheck = async (petId, userId) => Pet.findOne({ _id: petId, ownerId: userId });

// GET /api/pets/:id/water
export const getWaterLogs = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const today = new Date().toISOString().split('T')[0];
    const date = req.query.date || today;
    const logs = await WaterLog.find({ petId: pet._id, date }).sort({ timestamp: 1 });
    const total = logs.reduce((s, l) => s + l.amount, 0);

    res.json({ logs, total, date });
  } catch (err) { next(err); }
};

// POST /api/pets/:id/water
export const addWaterLog = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const { amount, source = 'Manual' } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: 'Amount must be positive.' });

    const date = new Date().toISOString().split('T')[0];
    const log = await WaterLog.create({ petId: pet._id, amount, source, date });
    res.status(201).json({ log });
  } catch (err) { next(err); }
};
