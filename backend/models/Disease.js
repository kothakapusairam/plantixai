const mongoose = require('mongoose');

const diseaseSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  plantType: { type: String, required: true },
  category: { type: String, enum: ['crop', 'vegetable', 'fruit', 'flower', 'general'], default: 'general' },
  causes: [String],
  symptoms: [String],
  prevention: [String],
  treatment: [String],
  climateAdvice: { type: String },
  fertilizers: [{ name: String, buyLink: String }],
  imageUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

diseaseSchema.index({ name: 'text', plantType: 'text' });

module.exports = mongoose.model('Disease', diseaseSchema);
