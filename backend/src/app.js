/**
 * Express Application
 * ===================
 * Sets up middleware, mounts all REST API routes.
 * Socket.IO and MQTT are initialised in server.js.
 */

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import petRoutes from './routes/petRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import foodRoutes from './routes/foodRoutes.js';
import waterRoutes from './routes/waterRoutes.js';
import deviceRoutes from './routes/deviceRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import { dispenseFood, dispenseWater, getCommands } from './controllers/deviceController.js';
import { protect } from './middleware/authMiddleware.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

const app = express();

// ── CORS ──────────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// ── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '5mb' }));  // 5mb allows base64 pet photos
app.use(express.urlencoded({ extended: true }));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'PetLover API', timestamp: new Date().toISOString() });
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/devices', deviceRoutes);

// Nested pet sub-routes
app.use('/api/pets/:id/health', healthRoutes);
app.use('/api/pets/:id/activity', activityRoutes);
app.use('/api/pets/:id/food', foodRoutes);
app.use('/api/pets/:id/water', waterRoutes);
app.use('/api/pets/:id/alerts', alertRoutes);

// Pet Center control endpoints
app.post('/api/pets/:id/center/food', protect, dispenseFood);
app.post('/api/pets/:id/center/water', protect, dispenseWater);
app.get('/api/pets/:id/center/commands', protect, getCommands);

// ── Error handling ────────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

export default app;
