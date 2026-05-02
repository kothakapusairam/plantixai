const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Detection = require('../models/Detection');
const Disease = require('../models/Disease');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);

// Dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [users, detections, diseases] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Detection.countDocuments(),
      Disease.countDocuments()
    ]);
    res.json({ success: true, stats: { users, detections, diseases } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Manage users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Detection.deleteMany({ user: req.params.id });
    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Manage detections
router.get('/detections', async (req, res) => {
  try {
    const detections = await Detection.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, detections });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Manage disease knowledge base
router.get('/diseases', async (req, res) => {
  try {
    const diseases = await Disease.find().sort({ createdAt: -1 });
    res.json({ success: true, diseases });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/diseases', async (req, res) => {
  try {
    const disease = await Disease.create(req.body);
    res.status(201).json({ success: true, disease });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/diseases/:id', async (req, res) => {
  try {
    const disease = await Disease.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, disease });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/diseases/:id', async (req, res) => {
  try {
    await Disease.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Disease entry deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
