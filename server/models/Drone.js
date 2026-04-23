const mongoose = require('mongoose');

const droneSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g., 'Cinematic', 'Industrial', 'Logistics'
  specs: {
    camera: String,
    flightTime: String,
    range: String,
    payload: String
  },
  status: { type: String, enum: ['available', 'busy', 'maintenance'], default: 'available' },
  image: String,
  hourlyRate: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Drone', droneSchema);
