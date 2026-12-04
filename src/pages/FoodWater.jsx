import React from 'react';
import { useParams } from 'react-router-dom';
import { Utensils, Droplets, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { mockFoodSummary, mockFoodLogs, mockWaterSummary, mockWaterLogs } from '../utils/mockData';

const ProgressRing = ({ value, max, color, size = 100 }) => {
  const pct = Math.min(100, (value / max) * 100);
  const r = (size / 2) - 10;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={8} className="dark:stroke-gray-700" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
    </svg>
  );
};

const weeklyFood = [
  { day: 'Mon', food: 180, water: 650 },
  { day: 'Tue', food: 200, water: 750 },
  { day: 'Wed', food: 160, water: 520 },
  { day: 'Thu', food: 195, water: 800 },
  { day: 'Fri', food: 200, water: 700 },
  { day: 'Sat', food: 170, water: 600 },
  { day: 'Sun', food: 160, water: 520 },
];

const FoodWater = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const foodPct = Math.round((mockFoodSummary.consumed / mockFoodSummary.target) * 100);
  const waterPct = Math.round((mockWaterSummary.consumed / mockWaterSummary.target) * 100);

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Food & Water Monitoring</h2>

      {/* Summary cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Food */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
              <Utensils size={20} className="text-amber-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Food Intake</h3>
              <p className="text-xs text-gray-400">Today's consumption</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <ProgressRing value={mockFoodSummary.consumed} max={mockFoodSummary.target} color="#f59e0b" size={100} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-900 dark:text-white">{foodPct}%</span>
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockFoodSummary.consumed}<span className="text-base font-normal text-gray-400">g</span></p>
              <p className="text-sm text-gray-400">of {mockFoodSummary.target}g daily target</p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">{mockFoodSummary.target - mockFoodSummary.consumed}g remaining</p>
              <p className="text-xs text-gray-400 mt-1">{mockFoodSummary.events} feeding events</p>
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Feeding History</h4>
            <div className="space-y-2">
              {mockFoodLogs.map(log => (
                <div key={log.id} className="flex items-center justify-between bg-amber-50 dark:bg-amber-900/10 rounded-xl px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={14} className="text-amber-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{log.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{log.amount} {log.unit}</span>
                    <span className="text-xs text-gray-400">{log.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Water */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
              <Droplets size={20} className="text-cyan-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Water Intake</h3>
              <p className="text-xs text-gray-400">Today's consumption</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <ProgressRing value={mockWaterSummary.consumed} max={mockWaterSummary.target} color="#06b6d4" size={100} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-900 dark:text-white">{waterPct}%</span>
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{mockWaterSummary.consumed}<span className="text-base font-normal text-gray-400">ml</span></p>
              <p className="text-sm text-gray-400">of {mockWaterSummary.target}ml daily target</p>
              <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">{mockWaterSummary.target - mockWaterSummary.consumed}ml remaining</p>
              <p className="text-xs text-gray-400 mt-1">{mockWaterSummary.events} drinking events</p>
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Drinking History</h4>
            <div className="space-y-2">
              {mockWaterLogs.map(log => (
                <div key={log.id} className="flex items-center justify-between bg-cyan-50 dark:bg-cyan-900/10 rounded-xl px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={14} className="text-cyan-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{log.time}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{log.amount} {log.unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Weekly Food & Water History</h3>
        <p className="text-xs text-gray-400 mb-4">7-day consumption trends</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weeklyFood} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} className="dark:fill-gray-400" />
            <YAxis tick={{ fontSize: 11 }} className="dark:fill-gray-400" />
            <Tooltip contentStyle={{ borderRadius: '12px' }} />
            <Bar dataKey="food" name="Food (g)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="water" name="Water (ml)" fill="#06b6d4" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FoodWater;
