import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobUrl: { type: String, trim: true, maxlength: 500, default: '' },
  salary: { type: String, trim: true, maxlength: 60, default: '' },
  appliedDate: { type: Date, default: Date.now },
  notes: { type: String, trim: true, maxlength: 2000, default: '' }
}, { timestamps: true });

applicationSchema.index({ user: 1, appliedDate: -1 });
export default mongoose.model('Application', applicationSchema);
