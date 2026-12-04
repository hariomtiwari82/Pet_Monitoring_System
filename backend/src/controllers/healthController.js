import HealthData from '../models/HealthData.js';
import Pet from '../models/Pet.js';

const ownerCheck = async (petId, userId) => {
  const pet = await Pet.findOne({ _id: petId, ownerId: userId });
  return pet;
};

// GET /api/pets/:id/health  — last N records
export const getHealth = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const { limit = 100, hours = 24 } = req.query;
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    const data = await HealthData.find({ petId: pet._id, timestamp: { $gte: since } })
      .sort({ timestamp: -1 }).limit(Number(limit));

    res.json({ data });
  } catch (err) { next(err); }
};

// GET /api/pets/:id/health/today
export const getHealthToday = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const start = new Date(); start.setHours(0, 0, 0, 0);
    const data = await HealthData.find({ petId: pet._id, timestamp: { $gte: start } })
      .sort({ timestamp: -1 });

    // Compute today's summary
    const latest = data[0] || null;
    const avgHR = data.length ? Math.round(data.reduce((s, d) => s + (d.heartRate || 0), 0) / data.length) : null;
    const maxTemp = data.length ? Math.max(...data.map(d => d.temperature || 0)) : null;
    const totalSteps = data.length ? Math.max(...data.map(d => d.steps || 0)) : 0;

    res.json({ latest, summary: { avgHR, maxTemp, totalSteps, readings: data.length } });
  } catch (err) { next(err); }
};
