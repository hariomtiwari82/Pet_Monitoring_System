import mongoose from 'mongoose';

/**
 * Device represents a physical smart collar.
 * Pre-registered by admin when collar is manufactured.
 * When a pet owner registers, collarId is linked to a Pet.
 */
const deviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true, uppercase: true }, // e.g. PL-DOG-7A82F1
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', default: null },
  isRegistered: { type: Boolean, default: false },
  firmwareVersion: { type: String, default: '1.0.0' },
  isOnline: { type: Boolean, default: false },
  battery: { type: Number, default: 100 },
  lastSeen: { type: Date, default: null },
  wifiStrength: { type: String, default: null },
  gpsLat: { type: Number },
  gpsLng: { type: Number },
}, { timestamps: true });

export default mongoose.model('Device', deviceSchema);
