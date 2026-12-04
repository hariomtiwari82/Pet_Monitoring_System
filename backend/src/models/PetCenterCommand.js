import mongoose from 'mongoose';

/**
 * Records every command sent to the Pet Center.
 * Owner → Backend → MQTT → ESP32 → Servo/Pump
 */
const commandSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['food', 'water'], required: true },
  amount: { type: String, required: true }, // e.g. '50g' or '100ml'
  status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
  mqttMessageId: { type: String },
  timestamp: { type: Date, default: Date.now },
}, { timestamps: false });

export default mongoose.model('PetCenterCommand', commandSchema);
