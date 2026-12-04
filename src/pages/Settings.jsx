import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Sun, Moon, Bell, Shield, Sliders, LogOut, Save, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Toggle = ({ enabled, onToggle, label, desc }) => (
  <div className="flex items-center justify-between py-3">
    <div>
      <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
      {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
    </div>
    <button onClick={onToggle} className={`w-12 h-6 rounded-full relative transition-colors ${enabled ? 'bg-teal-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
      <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow-sm ${enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
    </button>
  </div>
);

const Section = ({ title, icon: Icon, children }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
      <Icon size={18} className="text-teal-500" />
      <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
    </div>
    {children}
  </div>
);

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { petId } = useParams();

  const [notifs, setNotifs] = useState({
    collarDisconnect: true, lowBattery: true, unusualActivity: true,
    feedingComplete: true, lowFood: true, lowWater: true,
  });
  const [thresholds, setThresholds] = useState({
    minHR: 60, maxHR: 140, minTemp: 37.5, maxTemp: 39.5,
    minDailySteps: 3000, minWater: 500,
  });
  const [saved, setSaved] = useState(false);

  const toggleNotif = (key) => setNotifs(prev => ({ ...prev, [key]: !prev[key] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h2>

      {saved && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3 flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
          <CheckCircle size={14} /> Settings saved successfully.
        </div>
      )}

      {/* Account */}
      <Section title="Account" icon={Shield}>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wide">Full Name</label>
            <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">{user?.name}</p>
          </div>
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-wide">Email</label>
            <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">{user?.email}</p>
          </div>
          <div className="pt-2">
            <button className="text-sm text-teal-600 hover:underline">Change Password</button>
          </div>
        </div>
      </Section>

      {/* Appearance */}
      <Section title="Appearance" icon={isDark ? Moon : Sun}>
        <Toggle
          enabled={isDark}
          onToggle={toggleTheme}
          label="Dark Mode"
          desc="Switch between light and dark interface"
        />
      </Section>

      {/* Notifications */}
      <Section title="Notification Preferences" icon={Bell}>
        <div className="divide-y divide-gray-50 dark:divide-gray-700">
          {[
            { key: 'collarDisconnect', label: 'Collar Disconnected', desc: 'Alert when collar loses connection' },
            { key: 'lowBattery', label: 'Low Battery', desc: 'Alert when battery falls below 20%' },
            { key: 'unusualActivity', label: 'Unusual Activity Pattern', desc: 'Alert on activity below baseline' },
            { key: 'feedingComplete', label: 'Feeding Completed', desc: 'Notify when food is dispensed' },
            { key: 'lowFood', label: 'Low Food Level', desc: 'Alert when food tank is below 20%' },
            { key: 'lowWater', label: 'Low Water Level', desc: 'Alert when water tank is below 20%' },
          ].map(({ key, label, desc }) => (
            <Toggle key={key} enabled={notifs[key]} onToggle={() => toggleNotif(key)} label={label} desc={desc} />
          ))}
        </div>
      </Section>

      {/* Alert thresholds */}
      <Section title="Alert Thresholds" icon={Sliders}>
        <p className="text-xs text-amber-600 dark:text-amber-400 mb-4 bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg">
          Readings outside these ranges will trigger monitoring alerts (not diagnoses).
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { key: 'minHR', label: 'Min Heart Rate (BPM)' },
            { key: 'maxHR', label: 'Max Heart Rate (BPM)' },
            { key: 'minTemp', label: 'Min Temperature (°C)' },
            { key: 'maxTemp', label: 'Max Temperature (°C)' },
            { key: 'minDailySteps', label: 'Min Daily Steps' },
            { key: 'minWater', label: 'Min Daily Water (ml)' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1.5">{label}</label>
              <input
                type="number" value={thresholds[key]} step="0.1"
                onChange={e => setThresholds(prev => ({ ...prev, [key]: parseFloat(e.target.value) }))}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          ))}
        </div>
        <button onClick={handleSave} className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Save size={14} /> Save Thresholds
        </button>
      </Section>

      {/* Sign out */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
        <button onClick={() => { logout(); navigate('/'); }}
          className="w-full flex items-center justify-center gap-2 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium text-sm transition-colors">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
