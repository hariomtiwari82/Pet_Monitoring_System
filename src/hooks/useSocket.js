/**
 * useSocket hook
 * ==============
 * Connects to the backend Socket.IO server.
 * Joins the pet room so real-time collar updates arrive automatically.
 *
 * Usage in Dashboard:
 *   const { isConnected } = useSocket(petId, (data) => {
 *     // data = { heartRate, temperature, activity, steps, battery, lastSync }
 *     updateCollarData(data);
 *   });
 */

import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export const useSocket = (petId, onCollarUpdate) => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!petId) return;

    // Create socket connection
    socketRef.current = io(BACKEND_URL, {
      withCredentials: true,
      transports: ['websocket'],
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      setIsConnected(true);
      // Join pet-specific room to receive targeted updates
      socket.emit('join:pet', petId);
      console.log(`🔌 Socket connected — joined room pet:${petId}`);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      console.log('🔌 Socket disconnected');
    });

    // Real-time collar data from backend
    socket.on('collar:update', (data) => {
      if (data.petId === petId && onCollarUpdate) {
        onCollarUpdate(data);
      }
    });

    // Pet Center acknowledgement
    socket.on('center:ack', (data) => {
      console.log('✅ Pet Center ACK:', data);
    });

    return () => {
      socket.emit('leave:pet', petId);
      socket.disconnect();
    };
  }, [petId]);

  return { isConnected, socket: socketRef.current };
};
