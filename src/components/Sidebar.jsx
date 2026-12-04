import React from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import {
  LayoutDashboard, Heart, Activity, Brain, Droplets,
  Cpu, Bell, Smartphone, User, Settings, LogOut, PawPrint, Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePet } from '../context/PetContext';
import { mockAlerts } from '../utils/mockData';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '' },
  { icon: Heart, label: 'Health', path: '/health' },
  { icon: Activity, label: 'Activity', path: '/activity' },
  { icon: Brain, label: 'Behaviour', path: '/behaviour' },
  { icon: Droplets, label: 'Food & Water', path: '/food-water' },
  { icon: Cpu, label: 'Pet Center', path: '/pet-center' },
  { icon: Bell, label: 'Alerts', path: '/alerts', badge: true },
  { icon: Smartphone, label: 'Device', path: '/device' },
  { icon: User, label: 'Pet Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { petId } = useParams();
  const { logout } = useAuth();
  const { pets, activePet, setActivePetId } = usePet();
  const navigate = useNavigate();
  const unread = mockAlerts.filter(a => !a.read).length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const base = `/dashboard/${petId}`;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-900 
        border-r border-gray-200 dark:border-gray-700 z-40 
        flex flex-col transition-transform duration-300 shadow-xl lg:shadow-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Pet switcher */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">My Pets</p>
          <div className="space-y-1">
            {pets.map(pet => (
              <button
                key={pet._id}
                onClick={() => { setActivePetId(pet._id); navigate(`/dashboard/${pet._id}`); onClose?.(); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors text-left ${
                  activePet?._id === pet._id
                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  activePet?._id === pet._id ? 'bg-teal-200 dark:bg-teal-800 text-teal-700 dark:text-teal-300' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {pet.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{pet.name}</div>
                  <div className="text-xs opacity-70 truncate">{pet.breed}</div>
                </div>
                {activePet?._id === pet._id && (
                  <div className="w-2 h-2 rounded-full bg-teal-500" />
                )}
              </button>
            ))}
            <button
              onClick={() => { navigate('/register-pet'); onClose?.(); }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors text-sm"
            >
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-teal-300 dark:border-teal-700 flex items-center justify-center">
                <Plus size={14} />
              </div>
              Add New Pet
            </button>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map(({ icon: Icon, label, path, badge }) => (
            <NavLink
              key={label}
              to={base + path}
              end={path === ''}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`
              }
            >
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              {badge && unread > 0 && (
                <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {unread}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
