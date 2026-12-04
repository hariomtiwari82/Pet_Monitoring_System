import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart, Thermometer, Activity, Footprints, Moon, Flame,
  Battery, MapPin, ArrowRight, Droplets, Utensils
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import HealthCard from '../components/HealthCard';
import {
  getHeartRateStatus, getTempStatus, getBatteryColor, getActivityColor
} from '../utils/helpers';
import { generateHeartRateHistory, generateTempHistory } from '../utils/mockData';
import { mockFoodSummary, mockWaterSummary, mockActivityTimeline } from '../utils/mockData';

const ProgressBar = ({ value, max, color = 'bg-teal-500' }) => (
  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
    <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
  </div>
);

const Dashboard = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const [hrHistory, setHrHistory] = useState([]);
  const [tempHistory, setTempHistory] = useState([]);

  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  useEffect(() => {
    if (collar) {
      setHrHistory(generateHeartRateHistory(collar.heartRate));
      setTempHistory(generateTempHistory(collar.temperature));
    }
  }, []);

  // Update last chart point on real-time data
  useEffect(() => {
    if (collar && hrHistory.length) {
      setHrHistory(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...updated[updated.length - 1], value: collar.heartRate };
        return updated;
      });
    }
  }, [collar?.heartRate]);

  if (!pet) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Activity size={48} className="text-gray-300 dark:text-gray-600 mb-4" />
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">No Pet Selected</h2>
        <p className="text-gray-500 text-sm mt-1">Register a pet to start monitoring</p>
        <Link to="/register-pet" className="mt-4 px-6 py-2.5 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700 transition-colors">
          Register Pet
        </Link>
      </div>
    );
  }

  const hrStatus = getHeartRateStatus(collar?.heartRate, pet.category);
  const tempStatus = getTempStatus(collar?.temperature);

  const healthCards = [
    {
      icon: Heart, label: 'Heart Rate', value: collar?.heartRate ?? '--', unit: 'BPM',
      status: hrStatus.label, statusColor: hrStatus.color,
      bg: 'bg-red-100 dark:bg-red-900/30', iconColor: 'text-red-500', trend: 'up',
    },
    {
      icon: Thermometer, label: 'Body Temp', value: collar?.temperature ?? '--', unit: '°C',
      status: tempStatus.label, statusColor: tempStatus.color,
      bg: 'bg-orange-100 dark:bg-orange-900/30', iconColor: 'text-orange-500', trend: null,
    },
    {
      icon: Activity, label: 'Activity', value: collar?.activity ?? '--', unit: '',
      status: null, statusColor: '',
      bg: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-500', trend: null,
    },
    {
      icon: Footprints, label: 'Steps Today', value: collar?.steps?.toLocaleString() ?? '--', unit: '',
      status: 'steps', statusColor: 'text-teal-500',
      bg: 'bg-teal-100 dark:bg-teal-900/30', iconColor: 'text-teal-500', trend: 'up',
    },
    {
      icon: Moon, label: 'Sleep', value: collar ? `${collar.sleep.hours}h ${collar.sleep.minutes}m` : '--', unit: '',
      status: 'last night', statusColor: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/30', iconColor: 'text-purple-500', trend: null,
    },
    {
      icon: Flame, label: 'Calories', value: collar?.calories ?? '--', unit: 'kcal',
      status: 'estimated', statusColor: 'text-amber-500',
      bg: 'bg-amber-100 dark:bg-amber-900/30', iconColor: 'text-amber-500', trend: null,
    },
    {
      icon: Battery, label: 'Collar Battery', value: collar?.battery ?? '--', unit: '%',
      status: collar?.battery > 50 ? 'Good' : collar?.battery > 20 ? 'Low' : 'Critical',
      statusColor: getBatteryColor(collar?.battery ?? 0),
      bg: 'bg-green-100 dark:bg-green-900/30', iconColor: 'text-green-500', trend: 'down',
    },
    {
      icon: MapPin, label: 'Location', value: collar?.location ?? '--', unit: '',
      status: collar?.isConnected ? 'Live' : 'Offline', statusColor: collar?.isConnected ? 'text-green-500' : 'text-red-500',
      bg: 'bg-cyan-100 dark:bg-cyan-900/30', iconColor: 'text-cyan-500', trend: null,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Pet header */}
      <PetHeader pet={pet} collar={collar} />

      {/* Health cards grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Live Health Monitor</h2>
          <Link to={`/dashboard/${petId}/health`} className="flex items-center gap-1 text-sm text-teal-600 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {healthCards.map(card => <HealthCard key={card.label} {...card} />)}
        </div>
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Heart rate chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                <Heart size={16} className="text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Heart Rate</h3>
                <p className="text-xs text-gray-400">Last 24 hours</p>
              </div>
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{collar?.heartRate} <span className="text-xs font-normal text-gray-400">BPM</span></span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={hrHistory} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={5} className="dark:fill-gray-400" />
              <YAxis tick={{ fontSize: 10 }} domain={[50, 150]} className="dark:fill-gray-400" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} fill="url(#hrGrad)" name="BPM" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Temperature chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <Thermometer size={16} className="text-orange-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Body Temperature</h3>
                <p className="text-xs text-gray-400">Last 24 hours</p>
              </div>
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{collar?.temperature}° <span className="text-xs font-normal text-gray-400">°C</span></span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={tempHistory} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={5} className="dark:fill-gray-400" />
              <YAxis tick={{ fontSize: 10 }} domain={[37, 40]} className="dark:fill-gray-400" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2} fill="url(#tempGrad)" name="°C" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Food + Water + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Food */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
                <Utensils size={16} className="text-amber-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Food Today</h3>
            </div>
            <Link to={`/dashboard/${petId}/food-water`} className="text-xs text-teal-600 hover:underline">Details</Link>
          </div>
          <div className="flex items-end gap-1 mb-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{mockFoodSummary.consumed}</span>
            <span className="text-sm text-gray-400 mb-0.5">/ {mockFoodSummary.target} g</span>
          </div>
          <ProgressBar value={mockFoodSummary.consumed} max={mockFoodSummary.target} color="bg-amber-400" />
          <p className="text-xs text-gray-400 mt-2">{mockFoodSummary.events} feeding events today</p>
        </div>

        {/* Water */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                <Droplets size={16} className="text-cyan-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Water Today</h3>
            </div>
            <Link to={`/dashboard/${petId}/food-water`} className="text-xs text-teal-600 hover:underline">Details</Link>
          </div>
          <div className="flex items-end gap-1 mb-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{mockWaterSummary.consumed}</span>
            <span className="text-sm text-gray-400 mb-0.5">/ {mockWaterSummary.target} ml</span>
          </div>
          <ProgressBar value={mockWaterSummary.consumed} max={mockWaterSummary.target} color="bg-cyan-400" />
          <p className="text-xs text-gray-400 mt-2">{mockWaterSummary.events} drinking events today</p>
        </div>

        {/* Recent activity */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Activity size={16} className="text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Recent Activity</h3>
            </div>
            <Link to={`/dashboard/${petId}/activity`} className="text-xs text-teal-600 hover:underline">Timeline</Link>
          </div>
          <div className="space-y-2">
            {mockActivityTimeline.slice(-4).map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-10 flex-shrink-0">{item.time}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getActivityColor(item.activity)}`}>
                  {item.activity}
                </span>
                <span className="text-xs text-gray-400">{item.duration}m</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
