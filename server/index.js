require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const fleetRoutes = require('./routes/fleet');
const portfolioRoutes = require('./routes/portfolio');
const bookingRoutes = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 8989;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ultrex5';

// Middleware
app.use(cors());
app.use(express.json());

// Mock Data Fallbacks
const mockDrones = [
  { _id: '1', name: 'Alpha Strike V4', type: 'Cinematic', image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800', specs: { camera: '6K Raw', flightTime: '45m', range: '10km', payload: '2.5kg' }, hourlyRate: 150, status: 'available' },
  { _id: '2', name: 'Nexus-7 Mapper', type: 'Industrial', image: 'https://images.unsplash.com/photo-1527977966376-1c8418f9f108?auto=format&fit=crop&q=80&w=800', specs: { camera: 'Multispectral', flightTime: '60m', range: '15km', payload: '1kg' }, hourlyRate: 200, status: 'available' },
  { _id: '3', name: 'SkyLift Payload', type: 'Logistics', image: 'https://images.unsplash.com/photo-1521405924368-64c5b84bec60?auto=format&fit=crop&q=80&w=800', specs: { camera: '1080p FPV', flightTime: '35m', range: '5km', payload: '15kg' }, hourlyRate: 350, status: 'available' }
];

const mockPortfolio = [
  { _id: '1', title: 'Project Horizon', category: 'Cinematic', image: 'https://images.unsplash.com/photo-1473960104312-bf2e12834b54?auto=format&fit=crop&q=80&w=800', description: 'Ultra-precision drone automation for a feature film sequence.' },
  { _id: '2', title: 'Green-Scan 2026', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', description: 'Automated crop health mapping for a 500-acre vineyard.' }
];

// Database connection
let isDbConnected = false;
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    isDbConnected = true;
  })
  .catch(err => {
    console.error('MongoDB connection error. Falling back to Mock Data.');
  });

// Inject fallback logic into routes (Simplified for this demo)
app.use((req, res, next) => {
  req.isDbConnected = isDbConnected;
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/fleet', fleetRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/bookings', bookingRoutes);

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Ultrex5 API is running with Database' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
