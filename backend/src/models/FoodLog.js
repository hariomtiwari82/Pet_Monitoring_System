import mongoose from 'mongoose';

const foodLogSchema = new mongoose.Schema({
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true, index: true },
  amount: { type: Number, required: true }, // grams
  source: { type: String, enum: ['Scheduled', 'Manual', 'Auto'], default: 'Manual' },
  dispatchedBy: { type: String, default: 'owner' }, // owner | schedule
  date: { type: String, index: true }, // 'YYYY-MM-DD'
  timestamp: { type: Date, default: Date.now },
}, { timestamps: false });

export default mongoose.model('FoodLog', foodLogSchema);
