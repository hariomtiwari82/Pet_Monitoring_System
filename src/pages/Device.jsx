import React from 'react';
import { useParams } from 'react-router-dom';
import {
  Smartphone, Wifi, WifiOff, Battery, Thermometer, Heart,
  Activity, MapPin, CheckCircle, RefreshCw, Signal, Cpu
} from 'lucide-react';
import { usePet } from '../context/PetContext';
import PetHeader from '../components/PetHeader';
import { timeSince, getBatteryColor } from '../utils/helpers';

const InfoRow = ({ label, value, icon: Icon, valueColor }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-50 dark:border-gray-700 last:border-0">
    <div className="flex items-center gap-3">
      {Icon && <Icon size={15} className="text-gray-400" />}
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
    </div>
    <span className={`text-sm font-semibold ${valueColor || 'text-gray-900 dark:text-white'}`}>{value}</span>
  </div>
);

const Device = () => {
  const { petId } = useParams();
  const { activePet, collarData, pets } = usePet();
  const pet = pets.find(p => p._id === petId) || activePet;
  const collar = collarData[petId] || collarData[activePet?._id];

  const battColor = getBatteryColor(collar?.battery ?? 0);
  const isConnected = collar?.isConnected ?? false;

  const sensors = [
    { label: 'Body Temperature Sensor', icon: Thermometer, status: true },
    { label: 'Heart Rate Monitor', icon: Heart, status: true },
    { label: 'Accelerometer (Activity)', icon: Activity, status: true },
    { label: 'GPS Module', icon: MapPin, status: true },
    { label: 'Activity Monitoring', icon: Cpu, status: true },
  ];

  return (
    <div className="space-y-6">
      <PetHeader pet={pet} collar={collar} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Device Information</h2>

      {/* Collar status card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-14 h-14 ${isConnected ? 'bg-teal-600' : 'bg-gray-400'} rounded-2xl flex items-center justify-center shadow-md`}>
            <Smartphone size={28} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Smart Collar</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
              <span className={`text-sm font-medium ${isConnected ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs text-gray-400">Device ID</p>
            <p className="font-mono font-bold text-teal-600 dark:text-teal-400 text-sm">{collar?.deviceId || pet?.collarId}</p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
          <InfoRow label="Battery Level" value={`${collar?.battery ?? '--'}%`} icon={Battery} valueColor={battColor} />
          <InfoRow label="Wi-Fi Status" value={isConnected ? 'Connected' : 'Disconnected'} icon={Wifi}
            valueColor={isConnected ? 'text-green-500' : 'text-red-500'} />
          <InfoRow label="Signal Strength" value={collar?.wifiStrength || '--'} icon={Signal}
            valueColor={collar?.wifiStrength === 'Excellent' ? 'text-green-500' : collar?.wifiStrength === 'Good' ? 'text-teal-500' : 'text-amber-500'} />
          <InfoRow label="Last Synchronization" value={timeSince(collar?.lastSync)} icon={RefreshCw} />
          <InfoRow label="Firmware Version" value={`v${collar?.firmwareVersion || '1.0.0'}`} icon={Cpu} />
          <InfoRow label="GPS Location" value={collar?.location || '--'} icon={MapPin} />
          <InfoRow label="GPS Coordinates"
            value={collar?.gpsLat ? `${collar.gpsLat.toFixed(4)}, ${collar.gpsLng.toFixed(4)}` : '--'}
            icon={MapPin} />
        </div>
      </div>

      {/* Sensor status */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Onboard Sensors</h3>
        <div className="space-y-3">
          {sensors.map(({ label, icon: Icon, status }) => (
            <div key={label} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
                <Icon size={16} className="text-teal-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-500" />
                <span className="text-xs font-medium text-green-600 dark:text-green-400">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connection info */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Connectivity</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Protocol', value: 'MQTT over Wi-Fi', color: 'bg-teal-50 dark:bg-teal-900/20' },
            { label: 'Data Push', value: 'Every 5 seconds', color: 'bg-blue-50 dark:bg-blue-900/20' },
            { label: 'Real-time Updates', value: 'Socket.IO', color: 'bg-purple-50 dark:bg-purple-900/20' },
            { label: 'Hardware', value: 'ESP32 MCU', color: 'bg-green-50 dark:bg-green-900/20' },
          ].map(({ label, value, color }) => (
            <div key={label} className={`${color} rounded-xl p-4`}>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Low battery warning */}
      {(collar?.battery ?? 100) < 25 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-center gap-3">
          <Battery size={18} className="text-red-500" />
          <p className="text-sm text-red-600 dark:text-red-400">
            Collar battery is critically low ({collar?.battery}%). Please charge the device soon to avoid data loss.
          </p>
        </div>
      )}
    </div>
  );
};

export default Device;
