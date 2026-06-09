import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  figureName:        { type: String, required: true },
  figureTitle:       { type: String, required: true },
  category:          { type: String, required: true },
  actionTitle:       { type: String, required: true },
  actionDescription: { type: String, required: true },
  impact:            { type: String, enum: ['positive', 'negative', 'neutral'], required: true },
  source:            { type: String, default: '' },
  submitterEmail:    { type: String, default: '' },
  status:            { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
}, { timestamps: true });

export default mongoose.models.Submission || mongoose.model('Submission', submissionSchema);
