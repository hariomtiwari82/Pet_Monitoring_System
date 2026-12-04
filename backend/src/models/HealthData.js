import mongoose from 'mongoose';

/**
 * HealthData stores each reading from the smart collar.
 * Published via MQTT, saved by backend, streamed to frontend via Socket.IO.
 */
const healthDataSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true, index: true },
  deviceId: { type: String, required: true },
  heartRate: { type: Number }, // BPM
  temperature: { type: Number }, // Celsius
  activity: { type: String }, // Walking, Sleeping, etc.
  steps: { type: Number, default: 0 },
  battery: { type: Number },
  gpsLat: { type: Number },
  gpsLng: { type: Number },
  timestamp: { type: Date, default: Date.now, index: true },
}, { timestamps: false });

// TTL index: auto-delete records older than 90 days
healthDataSchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 90 });

export default mongoose.model('HealthData', healthDataSchema);
