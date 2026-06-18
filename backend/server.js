import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import inviteRoutes from './routes/inviteRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dinner_invite';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/responses', inviteRoutes);

// Health check / welcome route
app.get('/', (req, res) => {
  res.send('Dinner Invite API is running smoothly...');
});

// Database connection~
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully.');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  });
