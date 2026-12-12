import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';

const allowed = ['company', 'role', 'status', 'location', 'jobUrl', 'salary', 'appliedDate', 'notes'];
function validatePayload(body, partial = false) {
  const data = {};
  for (const key of allowed) if (body[key] !== undefined) data[key] = body[key];
  if (!partial && (!String(data.company || '').trim() || !String(data.role || '').trim())) {
    const error = new Error('Company and role are required'); error.status = 400; throw error;
  }
  if (data.company !== undefined && (!String(data.company).trim() || String(data.company).length > 100)) {
    const error = new Error('Company must be 1–100 characters'); error.status = 400; throw error;
  }
  if (data.role !== undefined && (!String(data.role).trim() || String(data.role).length > 100)) {
    const error = new Error('Role must be 1–100 characters'); error.status = 400; throw error;
  }
  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    const error = new Error(`Status must be one of: ${STATUSES.join(', ')}`); error.status = 400; throw error;
  }
  if (data.jobUrl && !/^https?:\/\//i.test(data.jobUrl)) {
    const error = new Error('Job URL must start with http:// or https://'); error.status = 400; throw error;
  }
  if (data.appliedDate && Number.isNaN(new Date(data.appliedDate).getTime())) {
    const error = new Error('Applied date is invalid'); error.status = 400; throw error;
  }
  return data;
}

export const listApplications = async (req, res) => {
  const { status, search } = req.query;
  const filter = { user: req.user._id };
  if (status && STATUSES.includes(status)) filter.status = status;
  if (search?.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [{ company: { $regex: safe, $options: 'i' } }, { role: { $regex: safe, $options: 'i' } }];
  }
  const applications = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 }).lean();
  res.json({ applications });
};

export const createApplication = async (req, res) => {
  const data = validatePayload(req.body);
  const application = await Application.create({ ...data, user: req.user._id });
  res.status(201).json({ application });
};

export const getApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID' });
  const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ application });
};

export const updateApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID' });
  const data = validatePayload(req.body, true);
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $set: data }, { new: true, runValidators: true }
  );
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ application });
};

export const deleteApplication = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID' });
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ message: 'Application deleted' });
};

export const getStats = async (req, res) => {
  const [total, grouped] = await Promise.all([
    Application.countDocuments({ user: req.user._id }),
    Application.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ])
  ]);
  const byStatus = Object.fromEntries(STATUSES.map(status => [status, 0]));
  grouped.forEach(item => { byStatus[item._id] = item.count; });
  res.json({ total, byStatus, interviews: byStatus.Interview, offers: byStatus.Offer, rejections: byStatus.Rejected });
};
