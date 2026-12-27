import { Router } from 'express';
import Complaint from './Complaint.js';
import { validateComplaint, canChangeStatus, CATEGORIES, STATUSES } from './validate.js';

const router = Router();

// List complaints, newest first, with optional filters.
router.get('/', async (req, res) => {
  const filter = {};
  // Accept only known values, so query objects never reach the database.
  if (STATUSES.includes(req.query.status)) filter.status = req.query.status;
  if (CATEGORIES.includes(req.query.category)) filter.category = req.query.category;
  res.json(await Complaint.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  const { errors, data } = validateComplaint(req.body);
  if (errors.length) return res.status(400).json({ error: errors.join('. ') });
  res.status(201).json(await Complaint.create(data));
});

router.patch('/:id/status', async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ error: 'Complaint not found' });

  const status = req.body?.status;
  if (!canChangeStatus(complaint.status, status)) {
    return res.status(400).json({ error: `Cannot change ${complaint.status} to ${status}` });
  }
  complaint.status = status;
  res.json(await complaint.save());
});

router.delete('/:id', async (req, res) => {
  const deleted = await Complaint.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Complaint not found' });
  res.status(204).end();
});

export default router;
