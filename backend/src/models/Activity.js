import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true, index: true },
  type: { type: String, required: true }, // Walking, Running, Sleeping, etc.
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  durationMinutes: { type: Number },
  steps: { type: Number, default: 0 },
  date: { type: String, index: true }, // 'YYYY-MM-DD' for easy daily queries
}, { timestamps: true });

activitySchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 90 });

export default mongoose.model('Activity', activitySchema);
