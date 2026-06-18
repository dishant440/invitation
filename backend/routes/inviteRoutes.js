import express from 'express';
import Response from '../models/Response.js';

const router = express.Router();

// GET all responses
router.get('/', async (req, res) => {
  try {
    const responses = await Response.find().sort({ createdAt: -1 });
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST save a response
router.post('/', async (req, res) => {
  const { inviteeName, accepted, date, time, foodPreferences, notes } = req.body;
  
  if (!date || !time) {
    return res.status(400).json({ message: 'Date and Time are required.' });
  }

  const response = new Response({
    inviteeName: inviteeName || 'Special Someone',
    accepted: accepted !== undefined ? accepted : true,
    date,
    time,
    foodPreferences: foodPreferences || [],
    notes: notes || ''
  });

  try {
    const newResponse = await response.save();
    res.status(201).json(newResponse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a response by ID
router.delete('/:id', async (req, res) => {
  try {
    const response = await Response.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }
    await Response.findByIdAndDelete(req.params.id);
    res.json({ message: 'Response deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
