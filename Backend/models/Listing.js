import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Cattle', 'Sheep & Goats', 'Poultry', 'Feeds'] },
  weight: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  age: { type: String, default: 'N/A' },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sellerName: { type: String, required: true },
  sellerPhone: { type: String, required: true },
  imageUrl: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Listing', listingSchema);