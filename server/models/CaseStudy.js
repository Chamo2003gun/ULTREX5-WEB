const mongoose = require('mongoose');

const caseStudySchema = new mongoose.Schema({
  title: { type: String, required: true },
  client: String,
  category: { type: String, required: true }, // e.g., 'Cinematic', 'Industrial', 'Event'
  description: { type: String, required: true },
  challenge: String,
  solution: String,
  results: [String],
  image: String,
  videoUrl: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CaseStudy', caseStudySchema);
