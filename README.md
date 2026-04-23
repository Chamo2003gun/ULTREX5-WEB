# Ultrex5 Full-Stack Platform

Welcome to the Ultrex5 web platform built using **React.js (Vite)** and **Node.js (Express)**.

## Architecture

The project is structured as a monorepo containing two main parts:
1. `client/` - The React frontend showcasing a premium "Glassmorphism" aesthetic.
2. `server/` - The Node.js REST API backend.

## Frontend Architecture (Client)
- **Framework:** React + Vite
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Styling:** Custom Glassmorphism CSS with Inter and Outfit fonts, dynamic deep navy blue and neon purple gradients.
- **Pages Implemented:**
  - `Home`: Video background hero, core pillars, trusted partners.
  - `Portfolio`: Filterable grid of high-quality case studies.
  - `Fleet`: Specs for drones and IoT hardware.
  - `Lab`: R&D intelligence dashboard.
  - `FindNearest`: Geospatial tracking interface.
  - `Booking`: Multi-step quote UI.
  - `Auth`: Sleek registration and login portal.
  - `ClientDashboard` & `AdminDashboard`: Personalized dashboards.

## Backend Architecture (Server)
- **Framework:** Express.js
- **Dependencies:** Mongoose (MongoDB), JWT, bcrypt, cors.
- **Endpoints:** Placeholder APIs for health check, authentication, and booking.

## Getting Started
To run the project locally:

1. **Start Backend Server:**
   ```bash
   cd server
   npm install
   npm run dev
   ```

2. **Start Frontend Server:**
   ```bash
   cd client
   npm install
   npm run dev
   ```
