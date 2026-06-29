import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ['buyer', 'seller'], default: 'buyer' },
  phone: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('User', userSchema);