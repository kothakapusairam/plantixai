const express = require('express');
const router = express.Router();
const Disease = require('../models/Disease');

router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};
    if (search) query.$text = { $search: search };
    if (category) query.category = category;
    const diseases = await Disease.find(query).limit(50);
    res.json({ success: true, diseases });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const disease = await Disease.findById(req.params.id);
    if (!disease) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, disease });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
