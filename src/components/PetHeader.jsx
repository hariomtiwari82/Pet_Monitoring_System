import React from 'react';
import { PawPrint, Wifi, WifiOff, Battery, RefreshCw } from 'lucide-react';
import { timeSince, getBatteryColor } from '../utils/helpers';

const PetHeader = ({ pet, collar, loading }) => {
  if (loading || !pet) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
        <div className="flex items-center gap-4">
          <div className="skeleton w-20 h-20 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-5 w-32" />
            <div className="skeleton h-3 w-48" />
            <div className="skeleton h-3 w-36" />
          </div>
        </div>
      </div>
    );
  }

  const battColor = getBatteryColor(collar?.battery ?? 0);
  const isConnected = collar?.isConnected ?? false;

  return (
    <div className="bg-gradient-to-r from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20 rounded-2xl p-5 shadow-sm border border-teal-100 dark:border-teal-800/50 mb-6">
      <div className="flex items-center gap-4 flex-wrap">
        {/* Avatar */}
        <div className="relative">
          {pet.photo ? (
            <img src={pet.photo} alt={pet.name} className="w-20 h-20 rounded-2xl object-cover shadow-md border-2 border-white dark:border-gray-700" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center shadow-md">
              <PawPrint size={36} className="text-white" />
            </div>
          )}
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 ${isConnected ? 'bg-green-500' : 'bg-red-400'}`} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white truncate">{pet.name}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{pet.breed} • {pet.category} • {pet.gender}</p>
          <div className="flex items-center gap-4 mt-2 flex-wrap">
            {/* Connection status */}
            <div className={`flex items-center gap-1.5 text-sm font-medium ${isConnected ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
              {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
              {isConnected ? 'Collar Connected' : 'Collar Offline'}
            </div>
            {/* Battery */}
            <div className={`flex items-center gap-1.5 text-sm font-medium ${battColor}`}>
              <Battery size={14} />
              Battery: {collar?.battery ?? '--'}%
            </div>
            {/* Last sync */}
            <div className="flex items-center gap-1.5 text-sm text-gray-400">
              <RefreshCw size={12} />
              Updated {timeSince(collar?.lastSync)}
            </div>
          </div>
        </div>

        {/* Collar ID badge */}
        <div className="bg-white/70 dark:bg-gray-800/70 rounded-xl px-3 py-2 text-xs border border-teal-200 dark:border-teal-800 hidden sm:block">
          <p className="text-gray-400 dark:text-gray-500 uppercase tracking-wide text-xs">Collar ID</p>
          <p className="font-mono font-semibold text-teal-700 dark:text-teal-300 mt-0.5">{pet.collarId}</p>
        </div>
      </div>
    </div>
  );
};

export default PetHeader;
