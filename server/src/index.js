import express from 'express';
import mongoose from 'mongoose';
import router from './routes.js';

const { MONGODB_URI, PORT = 5000 } = process.env;
const app = express();

app.use(express.json());
app.use('/api/complaints', router);

// Express 5 sends errors from async routes here automatically.
app.use((err, req, res, next) => {
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid complaint id' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

try {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}
