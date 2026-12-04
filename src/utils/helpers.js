// Utility helper functions

export const getAgeFromDOB = (dob) => {
  if (!dob) return 'Unknown';
  const birth = new Date(dob);
  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();
  if (years === 0) return `${months} months`;
  if (years === 1) return `1 year`;
  return `${years} years`;
};

export const formatTime = (isoString) => {
  if (!isoString) return '--';
  return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const timeSince = (isoString) => {
  if (!isoString) return '--';
  const seconds = Math.floor((new Date() - new Date(isoString)) / 1000);
  if (seconds < 10) return 'Just now';
  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
};

export const getHeartRateStatus = (hr, category = 'Dog') => {
  if (category === 'Dog') {
    if (hr >= 60 && hr <= 140) return { label: 'Normal', color: 'text-green-500' };
    if (hr < 60) return { label: 'Low', color: 'text-blue-500' };
    return { label: 'High', color: 'text-red-500' };
  } else {
    if (hr >= 120 && hr <= 220) return { label: 'Normal', color: 'text-green-500' };
    if (hr < 120) return { label: 'Low', color: 'text-blue-500' };
    return { label: 'High', color: 'text-red-500' };
  }
};

export const getTempStatus = (temp) => {
  if (temp >= 37.5 && temp <= 39.5) return { label: 'Normal', color: 'text-green-500' };
  if (temp < 37.5) return { label: 'Low', color: 'text-blue-500' };
  return { label: 'High', color: 'text-red-500' };
};

export const getBatteryColor = (level) => {
  if (level > 50) return 'text-green-500';
  if (level > 20) return 'text-yellow-500';
  return 'text-red-500';
};

export const getActivityColor = (activity) => {
  const map = {
    Walking: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    Running: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    Sleeping: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    Resting: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    Eating: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    Drinking: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
    Playing: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    Inactive: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  };
  return map[activity] || 'bg-teal-100 text-teal-700';
};

export const initials = (name) => {
  if (!name) return 'P';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};
