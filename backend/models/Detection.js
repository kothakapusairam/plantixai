const mongoose = require('mongoose');

const detectionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  imagePath: { type: String, required: true },
  plantName: { type: String, default: 'Unknown' },
  diseaseName: { type: String, default: 'Healthy' },
  confidence: { type: Number, default: 0 },
  causes: [String],
  prevention: [String],
  treatment: [String],
  fertilizers: [{ name: String, buyLink: String }],
  climateAdvice: { type: String, default: '' },
  isHealthy: { type: Boolean, default: false },
  rawApiResponse: { type: mongoose.Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Detection', detectionSchema);
