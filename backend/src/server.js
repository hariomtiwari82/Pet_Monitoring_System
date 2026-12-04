/**
 * PetLover Backend Server
 * =======================
 * Starts Express + Socket.IO + MQTT.
 *
 * Architecture:
 *   ESP32 Collar → MQTT → Node.js → MongoDB + Socket.IO → React Dashboard
 *   Owner → React → REST API → MQTT → ESP32 Pet Center → Servo/Pump
 */

import 'dotenv/config';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';
import app from './app.js';
import connectDB from './config/database.js';
import { initMqtt } from './services/mqttService.js';

const PORT = process.env.PORT || 5000;

// Create HTTP server (required for Socket.IO to share the same port)
const httpServer = createServer(app);

// ── Socket.IO Setup ───────────────────────────────────────────────────────────
const io = new SocketIO(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  /**
   * Client joins a pet-specific room to receive real-time collar updates.
   * React calls: socket.emit('join:pet', petId)
   * Backend emits to room: io.to(`pet:${petId}`).emit('collar:update', data)
   */
  socket.on('join:pet', (petId) => {
    socket.join(`pet:${petId}`);
    console.log(`📺 Socket ${socket.id} joined room pet:${petId}`);
  });

  socket.on('leave:pet', (petId) => {
    socket.leave(`pet:${petId}`);
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`);
  });
});

// ── Boot sequence ─────────────────────────────────────────────────────────────
const start = async () => {
  // 1. Connect to MongoDB
  await connectDB();

  // 2. Initialise MQTT — pass Socket.IO so MQTT handler can push to React
  initMqtt(io);

  // 3. Start HTTP server
  httpServer.listen(PORT, () => {
    console.log(`🚀 PetLover API running on http://localhost:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
};

start().catch((err) => {
  console.error('❌ Server failed to start:', err);
  process.exit(1);
});
