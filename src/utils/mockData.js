// ============================================================
// MOCK DATA - Replace with real API calls in production
// This file simulates data from the IoT collar and Pet Center
// ============================================================

export const mockUser = {
  _id: 'user001',
  name: 'Hariom Sharma',
  email: 'hariom@petlover.com',
  avatar: null,
  createdAt: '2026-01-15T10:00:00Z',
};

export const mockPets = [
  {
    _id: 'pet001',
    ownerId: 'user001',
    name: 'Bruno',
    category: 'Dog',
    breed: 'Golden Retriever',
    gender: 'Male',
    dateOfBirth: '2023-03-15',
    weight: 28.5,
    photo: null,
    collarId: 'PL-DOG-7A82F1',
    createdAt: '2026-01-20T10:00:00Z',
  },
  {
    _id: 'pet002',
    ownerId: 'user001',
    name: 'Milo',
    category: 'Cat',
    breed: 'Persian Cat',
    gender: 'Male',
    dateOfBirth: '2024-06-10',
    weight: 4.2,
    photo: null,
    collarId: 'PL-CAT-3B91D4',
    createdAt: '2026-02-10T10:00:00Z',
  },
];

// Real-time collar data (simulated)
export const mockCollarData = {
  pet001: {
    petId: 'pet001',
    deviceId: 'PL-DOG-7A82F1',
    heartRate: 92,
    temperature: 38.4,
    activity: 'Walking',
    steps: 4320,
    battery: 82,
    gpsLat: 28.6139,
    gpsLng: 77.2090,
    location: 'Home - Garden',
    wifiStrength: 'Excellent',
    isConnected: true,
    firmwareVersion: '1.0.0',
    lastSync: new Date().toISOString(),
    sleep: { hours: 7, minutes: 24 },
    calories: 340,
  },
  pet002: {
    petId: 'pet002',
    deviceId: 'PL-CAT-3B91D4',
    heartRate: 135,
    temperature: 38.1,
    activity: 'Resting',
    steps: 820,
    battery: 61,
    gpsLat: 28.6140,
    gpsLng: 77.2091,
    location: 'Home - Living Room',
    wifiStrength: 'Good',
    isConnected: true,
    firmwareVersion: '1.0.0',
    lastSync: new Date().toISOString(),
    sleep: { hours: 11, minutes: 10 },
    calories: 120,
  },
};

// Heart rate history (last 24 hours)
export const generateHeartRateHistory = (baseHR = 88) => {
  const now = new Date();
  return Array.from({ length: 24 }, (_, i) => {
    const time = new Date(now);
    time.setHours(time.getHours() - (23 - i));
    const variance = Math.floor(Math.random() * 20) - 10;
    return {
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: Math.max(60, Math.min(130, baseHR + variance)),
    };
  });
};

// Temperature history
export const generateTempHistory = (baseTemp = 38.3) => {
  const now = new Date();
  return Array.from({ length: 24 }, (_, i) => {
    const time = new Date(now);
    time.setHours(time.getHours() - (23 - i));
    const variance = (Math.random() * 0.6 - 0.3).toFixed(1);
    return {
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: parseFloat((baseTemp + parseFloat(variance)).toFixed(1)),
    };
  });
};

// Steps history (7 days)
export const generateStepsHistory = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    steps: Math.floor(Math.random() * 5000) + 2000,
    target: 6000,
  }));
};

// Activity timeline today
export const mockActivityTimeline = [
  { time: '06:30', activity: 'Waking Up', duration: 10, icon: '🌅' },
  { time: '07:00', activity: 'Walking', duration: 25, icon: '🚶' },
  { time: '07:45', activity: 'Eating', duration: 8, icon: '🍽️' },
  { time: '08:30', activity: 'Playing', duration: 30, icon: '🎾' },
  { time: '09:30', activity: 'Resting', duration: 90, icon: '😴' },
  { time: '11:00', activity: 'Walking', duration: 20, icon: '🚶' },
  { time: '11:45', activity: 'Drinking', duration: 5, icon: '💧' },
  { time: '12:00', activity: 'Eating', duration: 10, icon: '🍽️' },
  { time: '13:00', activity: 'Sleeping', duration: 120, icon: '💤' },
  { time: '15:00', activity: 'Playing', duration: 25, icon: '🎾' },
  { time: '16:00', activity: 'Running', duration: 15, icon: '🏃' },
  { time: '17:00', activity: 'Walking', duration: 35, icon: '🚶' },
  { time: '18:00', activity: 'Eating', duration: 10, icon: '🍽️' },
  { time: '19:30', activity: 'Resting', duration: 60, icon: '😴' },
];

// Activity summary
export const mockActivitySummary = {
  walking: { hours: 1, minutes: 20 },
  running: { hours: 0, minutes: 35 },
  playing: { hours: 0, minutes: 55 },
  sleeping: { hours: 7, minutes: 24 },
  resting: { hours: 3, minutes: 10 },
  eating: { hours: 0, minutes: 28 },
  drinking: { hours: 0, minutes: 15 },
};

// Food logs
export const mockFoodLogs = [
  { time: '08:00', amount: 50, unit: 'g', source: 'Scheduled', id: 'f1' },
  { time: '13:00', amount: 60, unit: 'g', source: 'Manual', id: 'f2' },
  { time: '19:00', amount: 50, unit: 'g', source: 'Scheduled', id: 'f3' },
];

export const mockFoodSummary = {
  consumed: 160,
  target: 200,
  unit: 'g',
  events: 3,
};

// Water logs
export const mockWaterLogs = [
  { time: '08:20', amount: 120, unit: 'ml', id: 'w1' },
  { time: '11:30', amount: 150, unit: 'ml', id: 'w2' },
  { time: '15:40', amount: 100, unit: 'ml', id: 'w3' },
  { time: '19:00', amount: 150, unit: 'ml', id: 'w4' },
];

export const mockWaterSummary = {
  consumed: 520,
  target: 800,
  unit: 'ml',
  events: 4,
};

// Pet Center status
export const mockPetCenter = {
  petId: 'pet001',
  isOnline: true,
  foodDispenserOnline: true,
  waterDispenserOnline: true,
  foodLevel: 72,
  waterLevel: 65,
  lastCommand: {
    type: 'food',
    amount: '50g',
    time: '19:30',
    status: 'Successful',
  },
  recentCommands: [
    { id: 'cmd1', type: 'food', amount: '50g', time: '19:30', status: 'success' },
    { id: 'cmd2', type: 'water', amount: '100ml', time: '20:00', status: 'success' },
    { id: 'cmd3', type: 'food', amount: '25g', time: '13:00', status: 'success' },
  ],
  schedule: [
    { id: 'sch1', time: '08:00', type: 'food', amount: '50g', enabled: true },
    { id: 'sch2', time: '13:00', type: 'food', amount: '50g', enabled: true },
    { id: 'sch3', time: '19:00', type: 'food', amount: '50g', enabled: true },
  ],
};

// Alerts
export const mockAlerts = [
  {
    id: 'a1',
    type: 'warning',
    title: 'Low Water Intake',
    description: "Bruno's water intake is below the daily target. Please ensure water is available.",
    time: '2h ago',
    timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString(),
    read: false,
    severity: 'medium',
    icon: 'droplets',
  },
  {
    id: 'a2',
    type: 'info',
    title: 'Feeding Completed',
    description: 'Scheduled feeding at 19:00 completed successfully. 50g dispensed.',
    time: '3h ago',
    timestamp: new Date(Date.now() - 3 * 60 * 60000).toISOString(),
    read: false,
    severity: 'low',
    icon: 'utensils',
  },
  {
    id: 'a3',
    type: 'warning',
    title: 'Unusual Activity Pattern',
    description: "Bruno's activity level has been lower than the recent baseline. Monitor if this continues.",
    time: '5h ago',
    timestamp: new Date(Date.now() - 5 * 60 * 60000).toISOString(),
    read: true,
    severity: 'medium',
    icon: 'activity',
  },
  {
    id: 'a4',
    type: 'error',
    title: 'Low Collar Battery',
    description: 'Collar battery is at 82%. Consider charging within 24 hours.',
    time: '1d ago',
    timestamp: new Date(Date.now() - 24 * 60 * 60000).toISOString(),
    read: true,
    severity: 'high',
    icon: 'battery-low',
  },
  {
    id: 'a5',
    type: 'success',
    title: 'Collar Reconnected',
    description: "Bruno's collar has reconnected successfully after a brief disconnection.",
    time: '1d ago',
    timestamp: new Date(Date.now() - 25 * 60 * 60000).toISOString(),
    read: true,
    severity: 'low',
    icon: 'wifi',
  },
];

// Valid collar IDs (simulating registered but unassigned collars in the system)
export const validCollarIds = [
  'PL-DOG-7A82F1',
  'PL-CAT-3B91D4',
  'PL-DOG-5C44A2',
  'PL-CAT-9E12B7',
  'PL-DOG-2F88C3',
  'PL-CAT-7D55E8',
];

// Behaviour data
export const mockBehaviourData = {
  current: 'Walking',
  confidence: 94,
  recentBehaviours: [
    { time: '06:30', behaviour: 'Resting', duration: 30 },
    { time: '07:00', behaviour: 'Walking', duration: 25 },
    { time: '07:30', behaviour: 'Eating', duration: 8 },
    { time: '08:30', behaviour: 'Playing', duration: 30 },
    { time: '09:30', behaviour: 'Sleeping', duration: 90 },
    { time: '11:00', behaviour: 'Walking', duration: 20 },
    { time: '13:00', behaviour: 'Sleeping', duration: 120 },
    { time: '15:00', behaviour: 'Playing', duration: 25 },
    { time: '16:00', behaviour: 'Running', duration: 15 },
    { time: '17:00', behaviour: 'Walking', duration: 35 },
  ],
  weeklyPattern: [
    { day: 'Mon', active: 3.5, sleep: 8, rest: 12.5 },
    { day: 'Tue', active: 4.2, sleep: 7.5, rest: 12.3 },
    { day: 'Wed', active: 3.8, sleep: 8.2, rest: 12.0 },
    { day: 'Thu', active: 4.5, sleep: 7.8, rest: 11.7 },
    { day: 'Fri', active: 5.0, sleep: 7.2, rest: 11.8 },
    { day: 'Sat', active: 5.5, sleep: 8.5, rest: 10.0 },
    { day: 'Sun', active: 4.0, sleep: 9.0, rest: 11.0 },
  ],
};
