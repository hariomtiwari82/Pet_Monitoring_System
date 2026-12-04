/**
 * MQTT Service
 * ============
 * Connects to the MQTT broker (Mosquitto / HiveMQ).
 * Subscribes to collar topics and forwards data to:
 *   1. MongoDB (HealthData model)
 *   2. Connected React clients via Socket.IO
 *
 * Collar publishes to:   petlover/{petId}/health
 * Pet Center subscribes: petlover/{petId}/center/food
 *                        petlover/{petId}/center/water
 *
 * ESP32 payload example:
 * {
 *   "petId": "...", "deviceId": "PL-DOG-7A82F1",
 *   "heartRate": 92, "temperature": 38.4,
 *   "activity": "walking", "steps": 4320,
 *   "battery": 82, "timestamp": "2026-09-19T10:30:00"
 * }
 */

import mqtt from 'mqtt';
import HealthData from '../models/HealthData.js';
import Device from '../models/Device.js';
import { createAlert } from './notificationService.js';

let client = null;
let io = null; // Socket.IO instance injected from app.js

export const initMqtt = (socketIo) => {
  io = socketIo;

  const brokerUrl = process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883';

  const options = {
    clientId: `petlover-backend-${Date.now()}`,
    clean: true,
    reconnectPeriod: 5000,
    ...(process.env.MQTT_USERNAME && {
      username: process.env.MQTT_USERNAME,
      password: process.env.MQTT_PASSWORD,
    }),
  };

  client = mqtt.connect(brokerUrl, options);

  client.on('connect', () => {
    console.log('✅ MQTT Connected to broker:', brokerUrl);
    // Subscribe to all collar health topics
    client.subscribe('petlover/+/health', { qos: 1 });
    client.subscribe('petlover/+/battery', { qos: 0 });
    client.subscribe('petlover/+/location', { qos: 0 });
    client.subscribe('petlover/+/center/ack', { qos: 1 }); // Pet Center acknowledgements
    console.log('📡 Subscribed to MQTT topics: petlover/+/health, battery, location, center/ack');
  });

  client.on('message', async (topic, message) => {
    try {
      const payload = JSON.parse(message.toString());
      const topicParts = topic.split('/'); // ['petlover', petId, 'health']

      if (topicParts[2] === 'health') {
        await handleHealthData(payload);
      } else if (topicParts[2] === 'center' && topicParts[3] === 'ack') {
        await handleCenterAck(payload);
      }
    } catch (err) {
      console.error('❌ MQTT message parse error:', err.message);
    }
  });

  client.on('error', (err) => {
    console.error('❌ MQTT Error:', err.message);
  });

  client.on('reconnect', () => {
    console.log('🔄 MQTT Reconnecting...');
  });

  client.on('offline', () => {
    console.warn('⚠ MQTT Client offline');
  });

  return client;
};

/**
 * Handle incoming health data from collar.
 * 1. Validate device
 * 2. Save to MongoDB
 * 3. Push to frontend via Socket.IO
 * 4. Check thresholds and generate alerts
 */
const handleHealthData = async (payload) => {
  const { petId, deviceId, heartRate, temperature, activity, steps, battery, timestamp } = payload;

  if (!petId || !deviceId) return;

  // Save health reading
  await HealthData.create({ petId, deviceId, heartRate, temperature, activity, steps, battery, timestamp: timestamp || new Date() });

  // Update device status
  await Device.findOneAndUpdate(
    { deviceId },
    { isOnline: true, battery, lastSeen: new Date() },
    { upsert: false }
  );

  // Emit real-time update to frontend dashboard via Socket.IO
  // React listens: socket.on('collar:update', (data) => { ... })
  if (io) {
    io.to(`pet:${petId}`).emit('collar:update', {
      petId, heartRate, temperature, activity, steps, battery,
      lastSync: new Date().toISOString(),
    });
  }

  // Check thresholds and create alerts (configurable per owner)
  await checkAlerts({ petId, heartRate, temperature, battery, activity });
};

/**
 * Handle Pet Center acknowledgement from ESP32.
 * ESP32 publishes to petlover/{petId}/center/ack when dispense completes.
 */
const handleCenterAck = async (payload) => {
  const { petId, commandId, status } = payload;
  if (io) {
    io.to(`pet:${petId}`).emit('center:ack', { petId, commandId, status });
  }
  console.log(`✅ Pet Center ACK — petId: ${petId}, status: ${status}`);
};

/**
 * Basic threshold checking.
 * Generates monitoring alerts (not diagnoses) when readings are outside configured ranges.
 */
const checkAlerts = async ({ petId, heartRate, temperature, battery }) => {
  // Low battery alert (< 20%)
  if (battery !== undefined && battery < 20) {
    await createAlert({ petId, type: 'error', title: 'Critical Battery Level', description: `Collar battery is at ${battery}%. Charge immediately.`, severity: 'high' });
  }
  // High temperature (> 40°C)
  if (temperature !== undefined && temperature > 40) {
    await createAlert({ petId, type: 'warning', title: 'High Temperature Reading', description: `Body temperature reading (${temperature}°C) is above the configured threshold. This is a monitoring alert, not a diagnosis.`, severity: 'high' });
  }
  // Low temperature (< 37°C)
  if (temperature !== undefined && temperature < 37) {
    await createAlert({ petId, type: 'warning', title: 'Low Temperature Reading', description: `Body temperature reading (${temperature}°C) is below the configured threshold. Monitor closely.`, severity: 'medium' });
  }
};

// Exported for use in device controller (dispense commands)
export const getMqttClient = () => {
  if (!client) throw new Error('MQTT client not initialised. Call initMqtt() first.');
  return client;
};
