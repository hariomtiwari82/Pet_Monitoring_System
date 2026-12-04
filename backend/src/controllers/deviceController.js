import Device from '../models/Device.js';
import Pet from '../models/Pet.js';
import PetCenterCommand from '../models/PetCenterCommand.js';
import { getMqttClient } from '../services/mqttService.js';

// GET /api/devices/:deviceId
export const getDevice = async (req, res, next) => {
  try {
    const device = await Device.findOne({ deviceId: req.params.deviceId.toUpperCase() }).populate('petId');
    if (!device) return res.status(404).json({ message: 'Device not found.' });
    res.json({ device });
  } catch (err) { next(err); }
};

// POST /api/devices/register  — admin seeds collars before they ship
export const registerDevice = async (req, res, next) => {
  try {
    const { deviceId } = req.body;
    if (!deviceId) return res.status(400).json({ message: 'deviceId required.' });
    const device = await Device.create({ deviceId: deviceId.toUpperCase() });
    res.status(201).json({ device });
  } catch (err) { next(err); }
};

/**
 * POST /api/pets/:id/center/food
 * Owner triggers food dispense → MQTT → ESP32 → Servo
 */
export const dispenseFood = async (req, res, next) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const { amount = '50g' } = req.body;

    // Publish MQTT command to Pet Center
    // Topic: petlover/{petId}/center/food
    const mqttClient = getMqttClient();
    const payload = JSON.stringify({ petId: pet._id.toString(), command: 'dispense', amount, timestamp: new Date().toISOString() });
    mqttClient.publish(`petlover/${pet._id}/center/food`, payload);

    // Record command in DB
    const cmd = await PetCenterCommand.create({
      petId: pet._id, ownerId: req.user._id, type: 'food', amount, status: 'pending',
    });

    res.json({ message: `Food dispense command sent (${amount}).`, commandId: cmd._id });
  } catch (err) { next(err); }
};

/**
 * POST /api/pets/:id/center/water
 * Owner triggers water dispense → MQTT → ESP32 → Pump
 */
export const dispenseWater = async (req, res, next) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });

    const { amount = '100ml' } = req.body;

    const mqttClient = getMqttClient();
    const payload = JSON.stringify({ petId: pet._id.toString(), command: 'dispense', amount, timestamp: new Date().toISOString() });
    mqttClient.publish(`petlover/${pet._id}/center/water`, payload);

    const cmd = await PetCenterCommand.create({
      petId: pet._id, ownerId: req.user._id, type: 'water', amount, status: 'pending',
    });

    res.json({ message: `Water dispense command sent (${amount}).`, commandId: cmd._id });
  } catch (err) { next(err); }
};

// GET /api/pets/:id/center/commands
export const getCommands = async (req, res, next) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, ownerId: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found.' });
    const commands = await PetCenterCommand.find({ petId: pet._id }).sort({ timestamp: -1 }).limit(20);
    res.json({ commands });
  } catch (err) { next(err); }
};
