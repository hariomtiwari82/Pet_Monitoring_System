import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Activity, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { mockActivityTimeline, mockActivitySummary } from '../utils/mockData';
import { getActivityColor } from '../utils/helpers';

const PIE_COLORS = {
  Walking: '#3b82f6', Running: '#f97316', Sleeping: '#8b5cf6',
  Resting: '#6b7280', Eating: '#f59e0b', Drinking: '#06b6d4',
  Playing: '#10b981',
};

const fmtTime = ({ hours, minutes }) => {
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

const Activity_Page = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const pieData = Object.entries(mockActivitySummary).map(([key, val]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value: val.hours * 60 + val.minutes,
    color: PIE_COLORS[key.charAt(0).toUpperCase() + key.slice(1)] || '#0d9488',
  })).filter(d => d.value > 0);

  const barData = Object.entries(mockActivitySummary).map(([key, val]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    minutes: val.hours * 60 + val.minutes,
  }));

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Activity Monitoring</h2>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-gray-500 dark:text-gray-400">Live tracking</span>
        </div>
      </div>

      {/* Current activity banner */}
      <div className="bg-gradient-to-r from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20 rounded-2xl p-5 border border-teal-100 dark:border-teal-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center">
            <Activity size={28} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Current Activity</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{collar?.activity || 'Unknown'}</h3>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">Steps Today</p>
            <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">{collar?.steps?.toLocaleString() || 0}</p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Today's Activity Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(mockActivitySummary).map(([key, val]) => {
            const label = key.charAt(0).toUpperCase() + key.slice(1);
            return (
              <div key={key} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getActivityColor(label)}`}>{label}</span>
                <p className="text-xl font-bold text-gray-900 dark:text-white mt-2">{fmtTime(val)}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Activity Breakdown (minutes)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 5, right: 10, bottom: 20, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" className="dark:fill-gray-400" />
              <YAxis tick={{ fontSize: 10 }} className="dark:fill-gray-400" />
              <Tooltip contentStyle={{ borderRadius: '12px' }} />
              <Bar dataKey="minutes" fill="#0d9488" radius={[4, 4, 0, 0]} name="Minutes">
                {barData.map((entry) => (
                  <Cell key={entry.name} fill={PIE_COLORS[entry.name] || '#0d9488'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Activity Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`${v} min`, '']} contentStyle={{ borderRadius: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Today's Activity Timeline</h3>
        <div className="space-y-0">
          {mockActivityTimeline.map((item, i) => (
            <div key={i} className="flex items-start gap-4 relative">
              {/* Timeline line */}
              {i < mockActivityTimeline.length - 1 && (
                <div className="absolute left-[2.35rem] top-8 bottom-0 w-0.5 bg-gray-100 dark:bg-gray-700" />
              )}
              <div className="flex items-center gap-3 min-w-0 py-3">
                <div className="w-8 text-xs text-gray-400 text-right flex-shrink-0">{item.time}</div>
                <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0 z-10 text-base">
                  {item.icon}
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${getActivityColor(item.activity)}`}>
                    {item.activity}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={11} /> {item.duration} min
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Activity_Page;
