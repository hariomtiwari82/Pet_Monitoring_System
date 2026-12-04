import Activity from '../models/Activity.js';
import Pet from '../models/Pet.js';

const ownerCheck = async (petId, userId) => Pet.findOne({ _id: petId, ownerId: userId });

// GET /api/pets/:id/activity
export const getActivities = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const today = new Date().toISOString().split('T')[0];
    const date = req.query.date || today;
    const activities = await Activity.find({ petId: pet._id, date }).sort({ startTime: 1 });

    res.json({ activities, date });
  } catch (err) { next(err); }
};

// GET /api/pets/:id/activity/today
export const getTodayActivity = async (req, res, next) => {
  try {
    const pet = await ownerCheck(req.params.id, req.user._id);
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const today = new Date().toISOString().split('T')[0];
    const activities = await Activity.find({ petId: pet._id, date: today });

    // Summarise by type
    const summary = {};
    activities.forEach(a => {
      if (!summary[a.type]) summary[a.type] = 0;
      summary[a.type] += a.durationMinutes || 0;
    });

    res.json({ activities, summary });
  } catch (err) { next(err); }
};
