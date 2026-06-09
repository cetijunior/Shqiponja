import mongoose from 'mongoose';

const actionSchema = new mongoose.Schema({
  date:        { type: String, required: true },
  title:       { type: String, required: true },
  description: { type: String, required: true },
  impact:      { type: String, enum: ['positive', 'negative', 'neutral'], required: true },
  points:      { type: Number, required: true },
  verified:    { type: Boolean, default: false },
  source:      { type: String, default: '' },
  category:    { type: String, default: '' },
}, { _id: false });

const historySchema = new mongoose.Schema(
  { period: String, score: Number },
  { _id: false }
);

const figureSchema = new mongoose.Schema({
  figureId:       { type: String, required: true, unique: true, index: true },
  name:           { type: String, required: true },
  title:          { type: String, required: true },
  category:       { type: String, required: true },
  score:          { type: Number, default: 0 },
  weeklyScore:    { type: Number, default: 0 },
  monthlyScore:   { type: Number, default: 0 },
  yearlyScore:    { type: Number, default: 0 },
  trend:          { type: String, enum: ['up', 'down', 'stable'], default: 'stable' },
  trendPoints:    { type: Number, default: 0 },
  bio:            { type: String, default: '' },
  region:         { type: String, default: '' },
  recentActions:  [actionSchema],
  scoreHistory:   [historySchema],
  submissionsCount: { type: Number, default: 0 },
  supportCount:   { type: Number, default: 0 },
  boycottCount:   { type: Number, default: 0 },
  verified:       { type: Boolean, default: false },
  tags:           [String],
}, { timestamps: true });

export default mongoose.models.Figure || mongoose.model('Figure', figureSchema);
