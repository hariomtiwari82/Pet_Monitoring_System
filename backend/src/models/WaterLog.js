import mongoose from 'mongoose';

const waterLogSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true, index: true },
  amount: { type: Number, required: true }, // ml
  source: { type: String, enum: ['Auto', 'Manual'], default: 'Auto' },
  date: { type: String, index: true }, // 'YYYY-MM-DD'
  timestamp: { type: Date, default: Date.now },
}, { timestamps: false });

export default mongoose.model('WaterLog', waterLogSchema);
