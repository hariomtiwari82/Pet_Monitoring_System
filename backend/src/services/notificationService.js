/**
 * Notification Service
 * ====================
 * Creates alert records in MongoDB.
 * Avoids duplicate alerts by checking for recent similar alerts (1-hour window).
 * Called by mqttService when thresholds are exceeded.
 */

import Alert from '../models/Alert.js';
import Pet from '../models/Pet.js';

/**
 * Create an alert for a pet.
 * Looks up the ownerId from the pet so the owner can see it in the dashboard.
 * De-duplicates: does not create same alert type more than once per hour.
 */
export const createAlert = async ({ petId, type, title, description, severity = 'medium' }) => {
  try {
    const pet = await Pet.findById(petId).select('ownerId');
    if (!pet) return;

    // Check for duplicate alert in last hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const existing = await Alert.findOne({ petId, title, timestamp: { $gte: oneHourAgo } });
    if (existing) return; // Already alerted recently

    await Alert.create({ petId, ownerId: pet.ownerId, type, title, description, severity });
    console.log(`🔔 Alert created for pet ${petId}: ${title}`);
  } catch (err) {
    console.error('❌ Failed to create alert:', err.message);
  }
};
