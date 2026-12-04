import Alert from '../models/Alert.js';
import Pet from '../models/Pet.js';

// GET /api/pets/:id/alerts
export const getAlerts = async (req, res, next) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const alerts = await Alert.find({ petId: pet._id }).sort({ timestamp: -1 }).limit(50);
    res.json({ alerts });
  } catch (err) { next(err); }
};

// PUT /api/alerts/:id/read
export const markRead = async (req, res, next) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user._id },
      { read: true },
      { new: true }
    );
    if (!alert) return res.status(404).json({ message: 'Alert not found.' });
    res.json({ alert });
  } catch (err) { next(err); }
};

// PUT /api/pets/:id/alerts/read-all
export const markAllRead = async (req, res, next) => {
  try {
    await Alert.updateMany({ ownerId: req.user._id, read: false }, { read: true });
    res.json({ message: 'All alerts marked as read.' });
  } catch (err) { next(err); }
};
