import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Cpu, Utensils, Droplets, CheckCircle, Clock, Zap, AlertTriangle, Plus, Trash2 } from 'lucide-react';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { mockPetCenter } from '../utils/mockData';

const FOOD_AMOUNTS = ['10g', '25g', '50g', '100g'];
const WATER_AMOUNTS = ['50ml', '100ml', '150ml', '200ml'];

const LevelBar = ({ value, color, label }) => (
  <div>
    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
      <span>{label}</span><span>{value}%</span>
    </div>
    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
      <div className={`${color} h-3 rounded-full transition-all`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

const PetCenter = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const [center, setCenter] = useState(mockPetCenter);
  const [foodAmt, setFoodAmt] = useState('50g');
  const [waterAmt, setWaterAmt] = useState('100ml');
  const [dispatching, setDispatching] = useState(null); // 'food' | 'water' | null
  const [commands, setCommands] = useState(mockPetCenter.recentCommands);
  const [schedules, setSchedules] = useState(mockPetCenter.schedule);
  const [newSched, setNewSched] = useState({ time: '', type: 'food', amount: '50g', enabled: true });

  /**
   * dispenseFood — sends command to backend
   * Backend: POST /api/pets/:id/center/food → MQTT → ESP32 → Servo
   */
  const dispense = async (type) => {
    if (!center.isOnline) return;
    setDispatching(type);
    await new Promise(r => setTimeout(r, 1800)); // Simulated MQTT round-trip
    const cmd = {
      id: 'cmd' + Date.now(),
      type,
      amount: type === 'food' ? foodAmt : waterAmt,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'success',
    };
    setCommands(prev => [cmd, ...prev.slice(0, 9)]);
    setCenter(prev => ({
      ...prev,
      foodLevel: type === 'food' ? Math.max(0, prev.foodLevel - 3) : prev.foodLevel,
      waterLevel: type === 'water' ? Math.max(0, prev.waterLevel - 2) : prev.waterLevel,
    }));
    setDispatching(null);
  };

  const addSchedule = () => {
    if (!newSched.time) return;
    setSchedules(prev => [...prev, { ...newSched, id: 'sch' + Date.now() }]);
    setNewSched({ time: '', type: 'food', amount: '50g', enabled: true });
  };

  const toggleSchedule = (id) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const removeSchedule = (id) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Smart Pet Center</h2>

      {/* Status card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-5">
          <div className={`w-12 h-12 ${center.isOnline ? 'bg-teal-600' : 'bg-gray-400'} rounded-xl flex items-center justify-center`}>
            <Cpu size={24} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Pet Center Status</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className={`w-2 h-2 rounded-full ${center.isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
              <span className={`text-sm font-medium ${center.isOnline ? 'text-green-600' : 'text-red-500'}`}>
                {center.isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        </div>

        {!center.isOnline && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 mb-4 flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-500" />
            <span className="text-sm text-red-600 dark:text-red-400">Pet Center is offline. Check device connection.</span>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Utensils size={16} className="text-amber-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">Food Dispenser</span>
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${center.foodDispenserOnline ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-600'}`}>
              {center.foodDispenserOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Droplets size={16} className="text-cyan-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">Water Dispenser</span>
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${center.waterDispenserOnline ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-600'}`}>
              {center.waterDispenserOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <LevelBar value={center.foodLevel} color="bg-amber-400" label="Food Tank Level" />
          <LevelBar value={center.waterLevel} color="bg-cyan-400" label="Water Tank Level" />
        </div>
        {(center.foodLevel < 25 || center.waterLevel < 25) && (
          <div className="mt-3 text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
            <AlertTriangle size={12} /> One or more tank levels are low. Refill soon.
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Food dispense */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
              <Utensils size={20} className="text-amber-500" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Dispense Food</h3>
          </div>
          <p className="text-xs text-gray-400 mb-3">Select amount to dispense</p>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {FOOD_AMOUNTS.map(a => (
              <button key={a} onClick={() => setFoodAmt(a)}
                className={`py-2 text-sm rounded-xl font-medium transition-colors ${foodAmt === a ? 'bg-amber-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/20'}`}>
                {a}
              </button>
            ))}
          </div>
          <button onClick={() => dispense('food')} disabled={!center.isOnline || dispatching === 'food'}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm">
            {dispatching === 'food' ? (
              <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Dispensing...</>
            ) : (
              <><Zap size={16} /> Dispense {foodAmt} Food</>
            )}
          </button>
          <p className="text-xs text-gray-400 text-center mt-2">Sends MQTT command → ESP32 → Servo motor</p>
        </div>

        {/* Water dispense */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
              <Droplets size={20} className="text-cyan-500" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Dispense Water</h3>
          </div>
          <p className="text-xs text-gray-400 mb-3">Select amount to dispense</p>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {WATER_AMOUNTS.map(a => (
              <button key={a} onClick={() => setWaterAmt(a)}
                className={`py-2 text-sm rounded-xl font-medium transition-colors ${waterAmt === a ? 'bg-cyan-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20'}`}>
                {a}
              </button>
            ))}
          </div>
          <button onClick={() => dispense('water')} disabled={!center.isOnline || dispatching === 'water'}
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm">
            {dispatching === 'water' ? (
              <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Dispensing...</>
            ) : (
              <><Zap size={16} /> Dispense {waterAmt} Water</>
            )}
          </button>
          <p className="text-xs text-gray-400 text-center mt-2">Sends MQTT command → ESP32 → Water pump</p>
        </div>
      </div>

      {/* Scheduled feeding */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <Clock size={20} className="text-teal-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Feeding Schedule</h3>
        </div>
        <div className="space-y-2 mb-4">
          {schedules.map(s => (
            <div key={s.id} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
                {s.type === 'food' ? <Utensils size={14} className="text-amber-500" /> : <Droplets size={14} className="text-cyan-500" />}
                <span className="text-sm font-medium text-gray-900 dark:text-white">{s.time}</span>
                <span className="text-xs text-gray-400">{s.amount}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${s.type === 'food' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400'}`}>{s.type}</span>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => toggleSchedule(s.id)} className={`w-10 h-5 rounded-full transition-colors relative ${s.enabled ? 'bg-teal-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${s.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
                <button onClick={() => removeSchedule(s.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Add schedule */}
        <div className="flex gap-2 flex-wrap">
          <input type="time" value={newSched.time} onChange={e => setNewSched(p => ({ ...p, time: e.target.value }))}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
          <select value={newSched.type} onChange={e => setNewSched(p => ({ ...p, type: e.target.value }))}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
            <option value="food">Food</option>
            <option value="water">Water</option>
          </select>
          <select value={newSched.amount} onChange={e => setNewSched(p => ({ ...p, amount: e.target.value }))}
            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
            {[...FOOD_AMOUNTS, ...WATER_AMOUNTS].filter((v, i, a) => a.indexOf(v) === i).map(a => <option key={a}>{a}</option>)}
          </select>
          <button onClick={addSchedule} className="flex items-center gap-1 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700 transition-colors">
            <Plus size={14} /> Add
          </button>
        </div>
      </div>

      {/* Recent commands */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Commands</h3>
        {commands.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">No commands sent yet.</p>
        ) : (
          <div className="space-y-2">
            {commands.slice(0, 8).map(cmd => (
              <div key={cmd.id} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  {cmd.type === 'food' ? <Utensils size={14} className="text-amber-500" /> : <Droplets size={14} className="text-cyan-500" />}
                  <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">{cmd.type} dispensed</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{cmd.amount}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">{cmd.time}</span>
                  <span className={`flex items-center gap-1 text-xs font-medium ${cmd.status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                    {cmd.status === 'success' ? <CheckCircle size={12} /> : '✗'} {cmd.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PetCenter;
