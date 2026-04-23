const express = require('express');
const router = express.Router();
const CaseStudy = require('../models/CaseStudy');

// Get all portfolio items
router.get('/', async (req, res) => {
  try {
    let cases = await CaseStudy.find();
    if (cases.length === 0) {
      cases = [
        { _id: '1', title: 'Project Horizon', category: 'Cinematic', image: 'https://images.unsplash.com/photo-1473960104312-bf2e12834b54?auto=format&fit=crop&q=80&w=800', description: 'Ultra-precision drone automation for a feature film sequence.' },
        { _id: '2', title: 'Green-Scan 2026', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', description: 'Automated crop health mapping for a 500-acre vineyard.' }
      ];
    }
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get single case study
router.get('/:id', async (req, res) => {
  try {
    const study = await CaseStudy.findById(req.params.id);
    if (!study) return res.status(404).json({ message: 'Case study not found' });
    res.json(study);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Create case study
router.post('/', async (req, res) => {
  try {
    const study = new CaseStudy(req.body);
    await study.save();
    res.status(201).json(study);
  } catch (err) {
    res.status(400).json({ message: 'Error creating case study', error: err.message });
  }
});

module.exports = router;
