import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, Activity, MapPin, Droplets, Bell, Shield, Zap, Wifi,
  ChevronRight, Star, PawPrint, Cpu, Thermometer, Brain,
  Battery, Clock, BarChart3, CheckCircle, ArrowRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

const Feature = ({ icon: Icon, title, desc, color }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 pet-card-hover">
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}>
      <Icon size={22} className="text-white" />
    </div>
    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

const Step = ({ num, title, desc }) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
        {num}
      </div>
      {num < 4 && <div className="w-0.5 h-12 bg-teal-200 dark:bg-teal-800 mt-2" />}
    </div>
    <div className="pb-8">
      <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{desc}</p>
    </div>
  </div>
);

const Home = () => {
  const [activeSection, setActiveSection] = useState('collar');

  const features = [
    { icon: Heart, title: 'Real-time Health Monitoring', desc: 'Continuous heart rate and body temperature tracking with instant alerts for abnormal readings.', color: 'bg-red-500' },
    { icon: Activity, title: 'Activity & Behaviour Tracking', desc: 'Intelligent accelerometer-based detection of walking, running, sleeping, playing and more.', color: 'bg-blue-500' },
    { icon: MapPin, title: 'GPS Location Tracking', desc: 'Always know where your pet is. Real-time GPS location with geofencing alerts.', color: 'bg-green-500' },
    { icon: Droplets, title: 'Automated Food & Water', desc: 'Smart Pet Center automates feeding and watering with scheduled and on-demand dispensing.', color: 'bg-cyan-500' },
    { icon: Bell, title: 'Intelligent Alerts', desc: 'Proactive monitoring alerts for activity patterns, health readings, battery, and device status.', color: 'bg-amber-500' },
    { icon: Wifi, title: 'Real-time Connectivity', desc: 'MQTT + Socket.IO architecture ensures your dashboard updates the moment new data arrives.', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-green-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-20 pb-24">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 dark:bg-teal-900/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-200/30 dark:bg-green-900/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Zap size={14} />
                IoT-Powered Smart Pet Care
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
                Smart Care for the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-green-500">
                  Pets You Love
                </span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Monitor your pet's health, behaviour, activity, food and water with one intelligent connected system.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link to="/register" className="flex items-center justify-center gap-2 px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold shadow-lg shadow-teal-500/30 transition-all hover:scale-105">
                  Register Your Pet <ArrowRight size={18} />
                </Link>
                <a href="#features" className="flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 rounded-xl font-semibold transition-colors">
                  Explore Features
                </a>
              </div>
              <div className="flex items-center gap-6 mt-10 justify-center lg:justify-start">
                {[['500+', 'Happy Pet Owners'], ['2', 'Smart Devices'], ['24/7', 'Monitoring']].map(([val, label]) => (
                  <div key={label} className="text-center">
                    <div className="text-xl font-bold text-teal-600 dark:text-teal-400">{val}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative flex items-center justify-center animate-float">
              <div className="relative w-80 h-80 mx-auto">
                {/* Main circle */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-green-500 rounded-full opacity-10 dark:opacity-20" />
                <div className="absolute inset-4 bg-gradient-to-br from-teal-500/20 to-green-500/20 rounded-full" />
                {/* Pet icon center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-teal-500 to-green-500 rounded-3xl shadow-2xl flex items-center justify-center rotate-12">
                    <PawPrint size={64} className="text-white -rotate-12" />
                  </div>
                </div>
                {/* Floating cards */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <Heart size={16} className="text-red-500" />
                    <div>
                      <div className="text-xs text-gray-500">Heart Rate</div>
                      <div className="font-bold text-gray-900 dark:text-white">92 BPM</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <Thermometer size={16} className="text-orange-500" />
                    <div>
                      <div className="text-xs text-gray-500">Temperature</div>
                      <div className="font-bold text-gray-900 dark:text-white">38.4°C</div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 -right-12 bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-teal-500" />
                    <div>
                      <div className="text-xs text-gray-500">Activity</div>
                      <div className="font-bold text-gray-900 dark:text-white text-sm">Walking</div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-2xl px-3 py-2 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <Battery size={16} className="text-green-500" />
                    <div>
                      <div className="text-xs text-gray-500">Battery</div>
                      <div className="font-bold text-gray-900 dark:text-white text-sm">82%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Star size={14} /> Features
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">Everything You Need to Monitor Your Pet</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">A complete IoT ecosystem built for modern pet owners who want real data, not guesswork.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => <Feature key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                How It Works
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Get Started in Minutes</h2>
              <Step num={1} title="Create Your Account" desc="Register as a pet owner with your name, email, and a secure password." />
              <Step num={2} title="Register Your Pet" desc="Add your pet's details and enter the unique collar ID printed on your smart collar device." />
              <Step num={3} title="System Connects" desc="PetLover verifies the collar, links it to your pet, and begins receiving live sensor data." />
              <Step num={4} title="Monitor & Control" desc="Access your personalized dashboard to view health data, control the Pet Center, and receive alerts." />
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-green-50 dark:from-gray-800 dark:to-gray-800 rounded-3xl p-8 border border-teal-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-6">System Architecture</h3>
              <div className="space-y-4">
                {[
                  { icon: PawPrint, label: 'Smart Collar (ESP32)', desc: 'Sensors collect health & activity data', color: 'bg-teal-500' },
                  { icon: Wifi, label: 'MQTT Protocol', desc: 'Secure real-time IoT communication', color: 'bg-blue-500' },
                  { icon: Cpu, label: 'Node.js Backend', desc: 'Processes data and stores in MongoDB', color: 'bg-purple-500' },
                  { icon: BarChart3, label: 'React Dashboard', desc: 'Real-time visualization via Socket.IO', color: 'bg-green-500' },
                ].map(({ icon: Icon, label, desc, color }, i) => (
                  <div key={label}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white text-sm">{label}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{desc}</div>
                      </div>
                    </div>
                    {i < 3 && <div className="ml-5 mt-1 h-4 w-0.5 bg-teal-300 dark:bg-teal-700" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Two Smart Devices, One Platform</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">The collar and Pet Center work together to give you complete visibility and control.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Collar */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                  <PawPrint size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-xl">Smart Collar</h3>
                  <p className="text-sm text-teal-600 dark:text-teal-400">Wearable Pet Monitor</p>
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">A lightweight ESP32-powered collar with multiple sensors that continuously transmits your pet's vital data over Wi-Fi.</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Heart, label: 'Heart Rate Monitor' },
                  { icon: Thermometer, label: 'Body Temperature' },
                  { icon: Activity, label: 'Accelerometer' },
                  { icon: MapPin, label: 'GPS Tracking' },
                  { icon: Battery, label: 'Battery Monitor' },
                  { icon: Wifi, label: 'Wi-Fi Connectivity' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle size={14} className="text-teal-500 flex-shrink-0" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            {/* Pet Center */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                  <Cpu size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-xl">Smart Pet Center</h3>
                  <p className="text-sm text-green-600 dark:text-green-400">Automated Food & Water</p>
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">An ESP32-powered automated dispenser with servo motors for precise food and water delivery, controllable remotely.</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Clock, label: 'Scheduled Feeding' },
                  { icon: Droplets, label: 'Water Automation' },
                  { icon: Zap, label: 'Remote Control' },
                  { icon: BarChart3, label: 'Consumption Tracking' },
                  { icon: Bell, label: 'Low Level Alerts' },
                  { icon: Wifi, label: 'MQTT Connected' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Monitoring preview */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Heart size={14} /> Health Monitoring
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Know Your Pet's Health in Real Time</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">Continuous sensor readings delivered every few seconds. Configurable thresholds trigger monitoring alerts — not diagnoses, but helpful signals to pay closer attention.</p>
              <ul className="space-y-3">
                {['Heart rate history with trend charts', 'Body temperature monitoring', 'Daily activity and calories estimate', 'Sleep duration tracking'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle size={16} className="text-teal-500 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Heart Rate', value: '92 BPM', status: 'Normal', color: 'bg-red-50 dark:bg-red-900/20', iconColor: 'text-red-500', icon: Heart },
                  { label: 'Temperature', value: '38.4°C', status: 'Normal', color: 'bg-orange-50 dark:bg-orange-900/20', iconColor: 'text-orange-500', icon: Thermometer },
                  { label: 'Steps Today', value: '4,320', status: 'Active', color: 'bg-blue-50 dark:bg-blue-900/20', iconColor: 'text-blue-500', icon: Activity },
                  { label: 'Sleep', value: '7h 24m', status: 'Good', color: 'bg-purple-50 dark:bg-purple-900/20', iconColor: 'text-purple-500', icon: Clock },
                ].map(({ label, value, status, color, iconColor, icon: Icon }) => (
                  <div key={label} className={`${color} rounded-xl p-4`}>
                    <Icon size={18} className={iconColor + ' mb-2'} />
                    <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
                    <div className="font-bold text-gray-900 dark:text-white">{value}</div>
                    <div className="text-xs text-green-500 font-medium">{status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alerts section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Bell size={14} /> Smart Alerts
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Never Miss a Thing</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-12">Real-time monitoring alerts keep you informed. These are monitoring signals, not veterinary diagnoses.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { label: 'Low Activity', desc: 'Activity below recent baseline', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
              { label: 'Unusual Heart Rate', desc: 'Reading outside configured range', icon: Heart, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
              { label: 'Low Water Intake', desc: 'Daily water target not met', icon: Droplets, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
              { label: 'Collar Disconnected', desc: 'Device lost Wi-Fi connection', icon: Wifi, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-800' },
              { label: 'Low Battery', desc: 'Collar battery below 20%', icon: Battery, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
              { label: 'Food Tank Low', desc: 'Pet Center food level below 20%', icon: Bell, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
            ].map(({ label, desc, icon: Icon, color, bg }) => (
              <div key={label} className={`${bg} rounded-xl p-4 text-left border border-transparent`}>
                <Icon size={20} className={color + ' mb-2'} />
                <div className="font-medium text-gray-900 dark:text-white text-sm">{label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-teal-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-8 w-64 h-64 bg-white rounded-full" />
          <div className="absolute bottom-8 left-8 w-48 h-48 bg-white rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <PawPrint size={48} className="text-white/80 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Care Smarter?</h2>
          <p className="text-teal-100 text-lg mb-8">Join hundreds of pet owners who monitor their pets with confidence using PetLover.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-4 bg-white text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-colors shadow-lg">
              Create Your Account
            </Link>
            <Link to="/login" className="px-8 py-4 border-2 border-white/50 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-teal-600 rounded-xl flex items-center justify-center">
                  <PawPrint size={16} className="text-white" />
                </div>
                <span className="text-white font-bold text-lg">PetLover</span>
              </div>
              <p className="text-sm leading-relaxed">Healthier Pets • Happier Lives</p>
              <p className="text-xs mt-2 text-gray-500">IoT-based smart pet monitoring and management system.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-teal-400 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">How It Works</a></li>
                <li><Link to="/register" className="hover:text-teal-400 transition-colors">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Devices</h4>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-teal-400 cursor-default">Smart Collar</li>
                <li className="hover:text-teal-400 cursor-default">Smart Pet Center</li>
                <li className="hover:text-teal-400 cursor-default">Mobile App (Soon)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Legal</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                PetLover is a monitoring tool. Alerts and readings are for informational purposes only and should not replace professional veterinary care.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
            <p>© 2026 PetLover. All rights reserved.</p>
            <p className="text-teal-500">Healthier Pets • Happier Lives</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
