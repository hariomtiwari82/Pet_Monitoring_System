import Pet from '../models/Pet.js';
import Device from '../models/Device.js';

// POST /api/pets
export const createPet = async (req, res, next) => {
  try {
    const { name, category, breed, gender, dateOfBirth, weight, photo, collarId } = req.body;

    // Verify collar exists and is unregistered
    const device = await Device.findOne({ deviceId: collarId.toUpperCase() });
    if (!device) return res.status(404).json({ message: 'Collar not found. Check the ID.' });
    if (device.isRegistered) return res.status(409).json({ message: 'This collar is already registered to another pet.' });

    const pet = await Pet.create({
      ownerId: req.user._id, name, category, breed, gender,
      dateOfBirth, weight, photo, collarId: collarId.toUpperCase(),
    });

    // Mark device as registered and link to pet
    device.isRegistered = true;
    device.petId = pet._id;
    await device.save();

    res.status(201).json({ pet });
  } catch (err) { next(err); }
};

// GET /api/pets
export const getPets = async (req, res, next) => {
  try {
    const pets = await Pet.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
    res.json({ pets });
  } catch (err) { next(err); }
};

// GET /api/pets/:id
export const getPet = async (req, res, next) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });
    res.json({ pet });
  } catch (err) { next(err); }
};

// PUT /api/pets/:id
export const updatePet = async (req, res, next) => {
  try {
    const allowed = ['name', 'breed', 'weight', 'photo', 'gender', 'dateOfBirth'];
    const updates = {};
    allowed.forEach(field => { if (req.body[field] !== undefined) updates[field] = req.body[field]; });

    const pet = await Pet.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });
    res.json({ pet });
  } catch (err) { next(err); }
};

// DELETE /api/pets/:id
export const deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findOneAndDelete({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    // Free the collar
    await Device.findOneAndUpdate(
      { deviceId: pet.collarId },
      { isRegistered: false, petId: null }
    );
    res.json({ message: 'Pet removed successfully.' });
  } catch (err) { next(err); }
};

// GET /api/devices/verify/:collarId  — used during pet registration
export const verifyCollar = async (req, res, next) => {
  try {
    const device = await Device.findOne({ deviceId: req.params.collarId.toUpperCase() });
    if (!device) return res.status(404).json({ message: 'Collar not found.' });
    if (device.isRegistered) return res.status(409).json({ message: 'Collar already registered.' });
    res.json({ message: 'Collar verified and available.', deviceId: device.deviceId });
  } catch (err) { next(err); }
};
