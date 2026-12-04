import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ['Dog', 'Cat'], required: true },
  breed: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female'], default: 'Male' },
  dateOfBirth: { type: Date },
  weight: { type: Number, min: 0 },
  photo: { type: String }, // URL or base64
  collarId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
}, { timestamps: true });

export default mongoose.model('Pet', petSchema);
