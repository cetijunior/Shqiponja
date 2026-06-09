import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  slug:        { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
  title:       { type: String, required: true },
  description: { type: String, required: true },
  date:        { type: Date, required: true },
  location:    { type: String, required: true },
  coords:      { type: [Number], default: [41.33, 19.82] },
  rsvpCount:   { type: Number, default: 0 },
  maxCapacity: { type: Number, default: 100 },
  status:      { type: String, enum: ['draft', 'published', 'past'], default: 'draft', index: true },
  featured:    { type: Boolean, default: false },
  image:       { type: String, default: '' },
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model('Event', eventSchema);
