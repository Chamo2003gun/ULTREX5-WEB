const express = require('express');
const router = express.Router();
const Drone = require('../models/Drone');

// Get all drones
router.get('/', async (req, res) => {
  try {
    let drones = await Drone.find();
    if (drones.length === 0) {
      // Return high-quality mock data if DB is empty
      drones = [
        { _id: '1', name: 'Alpha Strike V4', type: 'Cinematic', image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800', specs: { camera: '6K Raw', flightTime: '45m', range: '10km', payload: '2.5kg' }, hourlyRate: 150, status: 'available' },
        { _id: '2', name: 'Nexus-7 Mapper', type: 'Industrial', image: 'https://images.unsplash.com/photo-1527977966376-1c8418f9f108?auto=format&fit=crop&q=80&w=800', specs: { camera: 'Multispectral', flightTime: '60m', range: '15km', payload: '1kg' }, hourlyRate: 200, status: 'available' },
        { _id: '3', name: 'SkyLift Payload', type: 'Logistics', image: 'https://images.unsplash.com/photo-1521405924368-64c5b84bec60?auto=format&fit=crop&q=80&w=800', specs: { camera: '1080p FPV', flightTime: '35m', range: '5km', payload: '15kg' }, hourlyRate: 350, status: 'available' }
      ];
    }
    res.json(drones);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get single drone
router.get('/:id', async (req, res) => {
  try {
    const drone = await Drone.findById(req.params.id);
    if (!drone) return res.status(404).json({ message: 'Drone not found' });
    res.json(drone);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Create drone (Admin only middleware would be added later)
router.post('/', async (req, res) => {
  try {
    const drone = new Drone(req.body);
    await drone.save();
    res.status(201).json(drone);
  } catch (err) {
    res.status(400).json({ message: 'Error creating drone', error: err.message });
  }
});

module.exports = router;
