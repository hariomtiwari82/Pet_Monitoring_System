import React from 'react';
import { useParams } from 'react-router-dom';
import { Brain, AlertTriangle, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { mockBehaviourData } from '../utils/mockData';
import { getActivityColor } from '../utils/helpers';

const Behaviour = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const { current, confidence, recentBehaviours, weeklyPattern } = mockBehaviourData;

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Behaviour Monitoring</h2>
      </div>

      {/* Disclaimer */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 text-sm text-blue-700 dark:text-blue-300">
        ℹ Behaviour classification uses sensor data (accelerometer, GPS, temperature) to estimate activity patterns. This is not a veterinary assessment.
      </div>

      {/* Current behaviour */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-5 border border-purple-100 dark:border-purple-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center">
            <Brain size={28} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Detected Behaviour</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{collar?.activity || current}</h3>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-0.5">Confidence: {confidence}% (sensor-based classification)</p>
          </div>
        </div>
      </div>

      {/* Unusual pattern alert */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">Possible Unusual Activity Pattern</p>
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
            {pet?.name}'s activity level has been slightly lower than its recent 7-day baseline. This is a monitoring observation, not a diagnosis. If the pattern continues, consider consulting a vet.
          </p>
        </div>
      </div>

      {/* Recent behaviour timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Behaviour Timeline</h3>
        <div className="space-y-2">
          {recentBehaviours.map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5 border-b border-gray-50 dark:border-gray-700 last:border-0">
              <span className="text-xs text-gray-400 w-12 flex-shrink-0">{item.time}</span>
              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
                <div
                  className="h-full rounded-full flex items-center justify-start px-3"
                  style={{
                    width: `${Math.min(100, (item.duration / 120) * 100)}%`,
                    background: item.behaviour === 'Sleeping' ? '#8b5cf6' :
                      item.behaviour === 'Walking' ? '#3b82f6' :
                      item.behaviour === 'Playing' ? '#10b981' :
                      item.behaviour === 'Running' ? '#f97316' :
                      item.behaviour === 'Eating' ? '#f59e0b' : '#6b7280',
                    minWidth: '80px',
                  }}
                >
                  <span className="text-white text-xs font-medium truncate">{item.behaviour}</span>
                </div>
              </div>
              <span className="text-xs text-gray-400 w-12 text-right">{item.duration}m</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly pattern */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Weekly Activity Pattern</h3>
        <p className="text-xs text-gray-400 mb-4">Hours spent in each behaviour category per day</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weeklyPattern} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} className="dark:fill-gray-400" />
            <YAxis tick={{ fontSize: 11 }} className="dark:fill-gray-400" label={{ value: 'Hours', angle: -90, position: 'insideLeft', fontSize: 10 }} />
            <Tooltip contentStyle={{ borderRadius: '12px' }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="active" name="Active" fill="#0d9488" stackId="a" radius={[0, 0, 0, 0]} />
            <Bar dataKey="sleep" name="Sleep" fill="#8b5cf6" stackId="a" />
            <Bar dataKey="rest" name="Rest" fill="#94a3b8" stackId="a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pattern insight */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <TrendingDown size={20} className="text-teal-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Pattern Insights</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Most Active Day', value: 'Saturday', sub: '5.5h active time' },
            { label: 'Best Sleep Day', value: 'Sunday', sub: '9 hours sleep' },
            { label: 'Activity Trend', value: 'Stable', sub: 'vs last week' },
            { label: 'Behaviour Consistency', value: '92%', sub: 'pattern regularity' },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
              <p className="font-bold text-gray-900 dark:text-white">{value}</p>
              <p className="text-xs text-teal-600 dark:text-teal-400">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Behaviour;
