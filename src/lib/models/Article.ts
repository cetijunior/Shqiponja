import mongoose from 'mongoose';

const chipSchema = new mongoose.Schema(
  { label: String, labelAL: { type: String, default: '' }, class: String },
  { _id: false }
);

const articleSchema = new mongoose.Schema({
  slug:       { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
  name:       { type: String, required: true },
  value:      { type: String, default: '—' },
  investor:   { type: String, required: true },
  coords:     { type: [Number], default: [0, 0] },
  summaryEN:  { type: String, default: '' },
  summaryAL:  { type: String, default: '' },
  chips:      [chipSchema],
  sector:     { type: String, default: 'other' },
  isContro:   { type: Boolean, default: false },
  isApproved: { type: Boolean, default: false },
  featured:   { type: Boolean, default: false },
  articleHtml: { en: { type: String, default: '' }, al: { type: String, default: '' } },
  status:     { type: String, enum: ['draft', 'published', 'archived'], default: 'draft', index: true },
  publishedAt: { type: Date, default: null },
}, { timestamps: true });

export default mongoose.models.Article || mongoose.model('Article', articleSchema);
