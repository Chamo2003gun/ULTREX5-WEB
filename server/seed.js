require('dotenv').config();
const mongoose = require('mongoose');
const Drone = require('./models/Drone');
const CaseStudy = require('./models/CaseStudy');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ultrex5';

const drones = [
  {
    name: 'Ghost-V9',
    type: 'Cinematic',
    specs: { camera: '6K ProRes RAW', flightTime: '45 mins', range: '10 km', payload: '2kg' },
    hourlyRate: 250,
    status: 'available',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Atlas-Scan',
    type: 'Industrial',
    specs: { camera: 'LiDAR + Thermal', flightTime: '35 mins', range: '15 km', payload: '5kg' },
    hourlyRate: 400,
    status: 'available',
    image: 'https://images.unsplash.com/photo-1524143899391-7f8d68953164?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Neon-Gala',
    type: 'Logistics',
    specs: { camera: 'FHD Monitoring', flightTime: '25 mins', range: '5 km', payload: '15kg' },
    hourlyRate: 350,
    status: 'available',
    image: 'https://images.unsplash.com/photo-1521671410652-f7444c352c72?auto=format&fit=crop&q=80&w=800'
  }
];

const caseStudies = [
  {
    title: 'Project Horizon',
    client: 'Netflix Originals',
    category: 'Cinematic',
    description: 'High-speed chase sequence captured in 6K RAW with 180° motion blur precision.',
    challenge: 'Maintaining 120km/h tracking in dense forest environment.',
    results: ['Zero signal loss', '2TB of RAW footage captured', 'Award-winning sequence']
  },
  {
    title: 'Project Green-Scan',
    client: 'AgriCorp Global',
    category: 'Industrial',
    description: 'Automated multispectral mapping of 5000 acres for precision crop health analysis.',
    challenge: 'Vast area coverage with consistent resolution under varying wind conditions.',
    results: ['15% yield increase', '98% mapping accuracy', 'Completed in 2 days']
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding...');

    await Drone.deleteMany({});
    await CaseStudy.deleteMany({});

    await Drone.insertMany(drones);
    await CaseStudy.insertMany(caseStudies);

    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedDB();
