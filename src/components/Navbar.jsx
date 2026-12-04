import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Sun, Moon, Menu, X, PawPrint, ChevronDown, LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { usePet } from '../context/PetContext';
import { mockAlerts } from '../utils/mockData';
import { initials } from '../utils/helpers';

const Navbar = ({ onMenuToggle, showSidebar }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { pets, activePet, setActivePetId } = usePet();
  const navigate = useNavigate();

  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [petMenuOpen, setPetMenuOpen] = useState(false);

  const unreadAlerts = mockAlerts.filter(a => !a.read).length;

  const handleLogout = () => { logout(); navigate('/'); };

  const closeAll = () => { setNotifOpen(false); setUserMenuOpen(false); setPetMenuOpen(false); };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">

        {/* Left: Logo + hamburger */}
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <button onClick={onMenuToggle} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden">
              {showSidebar ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
          <Link to={isAuthenticated && activePet ? `/dashboard/${activePet._id}` : '/'} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-green-500 rounded-xl flex items-center justify-center shadow-md">
              <PawPrint size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-teal-600 dark:text-teal-400 hidden sm:block">PetLover</span>
          </Link>
        </div>

        {/* Center: Pet switcher (authenticated only) */}
        {isAuthenticated && pets.length > 0 && (
          <div className="relative hidden md:block">
            <button onClick={() => { setPetMenuOpen(!petMenuOpen); setNotifOpen(false); setUserMenuOpen(false); }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors">
              <PawPrint size={16} />
              <span className="font-medium text-sm">{activePet?.name || 'Select Pet'}</span>
              {activePet && <span className="text-xs text-teal-500 hidden lg:block">({activePet.breed})</span>}
              <ChevronDown size={14} />
            </button>
            {petMenuOpen && (
              <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 min-w-52 py-2 z-50">
                {pets.map(pet => (
                  <button key={pet._id}
                    onClick={() => { setActivePetId(pet._id); navigate(`/dashboard/${pet._id}`); closeAll(); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors text-left ${activePet?._id === pet._id ? 'bg-teal-50 dark:bg-gray-700' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center font-bold text-teal-700 dark:text-teal-300 text-sm">
                      {pet.name[0]}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white text-sm">{pet.name}</div>
                      <div className="text-xs text-gray-500">{pet.breed}</div>
                    </div>
                    {activePet?._id === pet._id && <div className="ml-auto w-2 h-2 rounded-full bg-teal-500" />}
                  </button>
                ))}
                <div className="border-t border-gray-200 dark:border-gray-700 mt-1 pt-1">
                  <Link to="/register-pet" onClick={closeAll}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-teal-600 hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors">
                    + Add New Pet
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          {/* Theme toggle */}
          <button onClick={toggleTheme} title={isDark ? 'Light mode' : 'Dark mode'}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              {/* Notifications */}
              <div className="relative">
                <button onClick={() => { setNotifOpen(!notifOpen); setUserMenuOpen(false); setPetMenuOpen(false); }}
                  className="relative p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Bell size={18} />
                  {unreadAlerts > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold leading-none">
                      {unreadAlerts}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                      <span className="font-semibold text-gray-900 dark:text-white">Notifications</span>
                      <span className="text-xs text-teal-600 cursor-pointer hover:underline">Mark all read</span>
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {mockAlerts.slice(0, 4).map(alert => (
                        <div key={alert.id} className={`p-3 border-b border-gray-100 dark:border-gray-700 last:border-0 ${!alert.read ? 'bg-teal-50/50 dark:bg-teal-900/20' : ''}`}>
                          <div className="flex items-start gap-2">
                            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!alert.read ? 'bg-teal-500' : 'bg-gray-300'}`} />
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{alert.title}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{alert.description}</div>
                              <div className="text-xs text-gray-400 mt-1">{alert.time}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-gray-100 dark:border-gray-700">
                      <Link to={`/dashboard/${activePet?._id}/alerts`} onClick={closeAll} className="text-sm text-teal-600 hover:underline">
                        View all alerts
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* User menu */}
              <div className="relative">
                <button onClick={() => { setUserMenuOpen(!userMenuOpen); setNotifOpen(false); setPetMenuOpen(false); }}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ml-1">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-green-500 flex items-center justify-center text-white text-sm font-bold">
                    {initials(user?.name)}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">{user?.name?.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</div>
                      <div className="text-xs text-gray-500 truncate">{user?.email}</div>
                    </div>
                    <Link to={`/dashboard/${activePet?._id}/profile`} onClick={closeAll}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors">
                      <User size={14} /> Pet Profile
                    </Link>
                    <Link to={`/dashboard/${activePet?._id}/settings`} onClick={closeAll}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors">
                      <Settings size={14} /> Settings
                    </Link>
                    <div className="border-t border-gray-200 dark:border-gray-700 mt-1 pt-1">
                      <button onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 w-full transition-colors">
                        <LogOut size={14} /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                Login
              </Link>
              <Link to="/register" className="px-4 py-2 text-sm font-medium bg-teal-600 hover:bg-teal-700 text-white rounded-xl transition-colors shadow-sm">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
