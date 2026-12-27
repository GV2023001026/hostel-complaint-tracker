import mongoose from 'mongoose';
import { CATEGORIES, STATUSES } from './validate.js';

const complaintSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    room: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: CATEGORIES, required: true },
    status: { type: String, enum: STATUSES, default: 'Open' },
  },
  { timestamps: true }
);

export default mongoose.model('Complaint', complaintSchema);
