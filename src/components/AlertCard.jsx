import React from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle, Activity, Droplets, Utensils, Wifi, Battery } from 'lucide-react';

const iconMap = {
  'activity': Activity,
  'droplets': Droplets,
  'utensils': Utensils,
  'wifi': Wifi,
  'battery-low': Battery,
};

const typeConfig = {
  error: { bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800', icon: XCircle, iconColor: 'text-red-500' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', icon: AlertTriangle, iconColor: 'text-amber-500' },
  info: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', icon: Info, iconColor: 'text-blue-500' },
  success: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', icon: CheckCircle, iconColor: 'text-green-500' },
};

const AlertCard = ({ alert, onRead }) => {
  const config = typeConfig[alert.type] || typeConfig.info;
  const TypeIcon = config.icon;

  return (
    <div className={`rounded-xl p-4 border ${config.bg} ${config.border} ${!alert.read ? 'shadow-sm' : 'opacity-70'} transition-all`}>
      <div className="flex items-start gap-3">
        <TypeIcon size={18} className={config.iconColor + ' flex-shrink-0 mt-0.5'} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <p className={`text-sm font-semibold text-gray-900 dark:text-white ${!alert.read ? 'font-bold' : ''}`}>
              {alert.title}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 flex-shrink-0">{alert.time}</span>
              {!alert.read && <div className="w-2 h-2 rounded-full bg-teal-500 flex-shrink-0" />}
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{alert.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize
              ${alert.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                alert.severity === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'}`}>
              {alert.severity}
            </span>
            {!alert.read && (
              <button onClick={() => onRead?.(alert.id)} className="text-xs text-teal-600 hover:underline">
                Mark as read
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertCard;
