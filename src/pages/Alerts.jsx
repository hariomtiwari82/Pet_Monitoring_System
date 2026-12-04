import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bell, CheckCheck, Filter } from 'lucide-react';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import AlertCard from '../components/AlertCard';
import { mockAlerts } from '../utils/mockData';

const FILTERS = ['All', 'Unread', 'Error', 'Warning', 'Info', 'Success'];

const Alerts = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const [alerts, setAlerts] = useState(mockAlerts);
  const [filter, setFilter] = useState('All');

  const markRead = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })));

  const filtered = alerts.filter(a => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !a.read;
    return a.type === filter.toLowerCase();
  });

  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Alerts</h2>
          {unreadCount > 0 && (
            <span className="px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold rounded-full">
              {unreadCount} unread
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-sm text-teal-600 hover:underline">
            <CheckCheck size={14} /> Mark all as read
          </button>
        )}
      </div>

      {/* Disclaimer */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 text-sm text-blue-700 dark:text-blue-300">
        ℹ Alerts are monitoring warnings based on sensor readings and configured thresholds. They are not veterinary diagnoses.
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <Filter size={16} className="text-gray-400 self-center" />
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
              filter === f
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}>
            {f}
          </button>
        ))}
      </div>

      {/* Alerts list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Bell size={48} className="text-gray-200 dark:text-gray-700 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No alerts found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(alert => (
            <AlertCard key={alert.id} alert={alert} onRead={markRead} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;
