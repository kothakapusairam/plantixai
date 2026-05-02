const express = require('express');
const router = express.Router();
const Detection = require('../models/Detection');
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const detections = await Detection.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, detections });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const detection = await Detection.findOne({ _id: req.params.id, user: req.user._id });
    if (!detection) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, detection });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    await Detection.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
