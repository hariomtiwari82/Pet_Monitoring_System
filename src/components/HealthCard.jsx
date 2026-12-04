import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const HealthCard = ({ icon: Icon, label, value, unit, status, statusColor, trend, bg, iconColor, loading }) => {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-blue-400' : 'text-gray-400';

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 space-y-3">
        <div className="skeleton h-8 w-8 rounded-xl" />
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-6 w-28" />
        <div className="skeleton h-3 w-14" />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 pet-card-hover cursor-default">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
          <Icon size={20} className={iconColor} />
        </div>
        {trend && (
          <TrendIcon size={14} className={trendColor} />
        )}
      </div>
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</p>
      <div className="flex items-end gap-1 mt-1">
        <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
        <span className="text-sm text-gray-400 mb-0.5">{unit}</span>
      </div>
      {status && (
        <span className={`text-xs font-semibold ${statusColor} mt-1 inline-block`}>{status}</span>
      )}
    </div>
  );
};

export default HealthCard;
