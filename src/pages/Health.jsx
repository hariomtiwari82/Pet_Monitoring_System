import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Thermometer, Activity, Moon, Flame, Footprints } from 'lucide-react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { generateHeartRateHistory, generateTempHistory, generateStepsHistory } from '../utils/mockData';
import {
  getHeartRateStatus, getTempStatus
} from '../utils/helpers';

const RANGES = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days'];

const StatCard = ({ icon: Icon, label, value, unit, status, statusColor, bg, iconColor }) => (
  <div className={`${bg} rounded-2xl p-5 border border-transparent`}>
    <div className="flex items-center gap-3 mb-2">
      <Icon size={18} className={iconColor} />
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
    </div>
    <div className="flex items-end gap-1">
      <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
      <span className="text-sm text-gray-400 mb-0.5">{unit}</span>
    </div>
    {status && <span className={`text-xs font-semibold ${statusColor} mt-1 block`}>{status}</span>}
  </div>
);

const Health = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];
  const [range, setRange] = useState('Today');

  const hrHistory = generateHeartRateHistory(collar?.heartRate || 90);
  const tempHistory = generateTempHistory(collar?.temperature || 38.3);
  const stepsHistory = generateStepsHistory();
  const hrStatus = getHeartRateStatus(collar?.heartRate, pet?.category);
  const tempStatus = getTempStatus(collar?.temperature);

  const stats = [
    { icon: Heart, label: 'Heart Rate', value: collar?.heartRate ?? '--', unit: 'BPM', status: hrStatus.label, statusColor: hrStatus.color, bg: 'bg-red-50 dark:bg-red-900/20', iconColor: 'text-red-500' },
    { icon: Thermometer, label: 'Body Temperature', value: collar?.temperature ?? '--', unit: '°C', status: tempStatus.label, statusColor: tempStatus.color, bg: 'bg-orange-50 dark:bg-orange-900/20', iconColor: 'text-orange-500' },
    { icon: Footprints, label: 'Steps Today', value: collar?.steps?.toLocaleString() ?? '--', unit: '', status: 'steps walked', statusColor: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-900/20', iconColor: 'text-teal-500' },
    { icon: Moon, label: 'Sleep Duration', value: collar ? `${collar.sleep.hours}h ${collar.sleep.minutes}m` : '--', unit: '', status: 'last night', statusColor: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', iconColor: 'text-purple-500' },
    { icon: Flame, label: 'Calories', value: collar?.calories ?? '--', unit: 'kcal', status: 'estimated', statusColor: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', iconColor: 'text-amber-500' },
    { icon: Activity, label: 'Activity Level', value: collar?.activity ?? '--', unit: '', status: 'current', statusColor: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', iconColor: 'text-blue-500' },
  ];

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Health Monitoring</h2>
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          {RANGES.map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${range === r ? 'bg-white dark:bg-gray-700 text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-sm text-amber-700 dark:text-amber-300">
        ⚠ These readings are monitoring indicators only and are not veterinary diagnoses. Consult a vet for medical concerns.
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Heart rate chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Heart Rate History</h3>
        <p className="text-xs text-gray-400 mb-4">Normal range: 60–140 BPM (Dog) / 120–220 BPM (Cat)</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={hrHistory} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="hrG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
            <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={3} className="dark:fill-gray-400" />
            <YAxis tick={{ fontSize: 10 }} domain={[50, 150]} className="dark:fill-gray-400" />
            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
            <Area type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} fill="url(#hrG)" name="Heart Rate (BPM)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Temperature chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Body Temperature History</h3>
        <p className="text-xs text-gray-400 mb-4">Normal range: 37.5°C – 39.5°C</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={tempHistory} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
            <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={3} className="dark:fill-gray-400" />
            <YAxis tick={{ fontSize: 10 }} domain={[37, 40]} className="dark:fill-gray-400" />
            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
            <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2} dot={false} name="Temperature (°C)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily steps */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Daily Activity (Steps)</h3>
        <p className="text-xs text-gray-400 mb-4">Daily step count vs target</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={stepsHistory} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} className="dark:fill-gray-400" />
            <YAxis tick={{ fontSize: 10 }} className="dark:fill-gray-400" />
            <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="steps" fill="#0d9488" radius={[4, 4, 0, 0]} name="Steps" />
            <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Health;
