import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Fleet from './pages/Fleet';
import Lab from './pages/Lab';
import FindNearest from './pages/FindNearest';
import Booking from './pages/Booking';
import Auth from './pages/Auth';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/find-nearest" element={<FindNearest />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<ClientDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
