import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PetProvider } from './context/PetContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterPet from './pages/RegisterPet';

// Dashboard pages
import Dashboard from './pages/Dashboard';
import Health from './pages/Health';
import Activity from './pages/Activity';
import Behaviour from './pages/Behaviour';
import FoodWater from './pages/FoodWater';
import PetCenter from './pages/PetCenter';
import Alerts from './pages/Alerts';
import Device from './pages/Device';
import PetProfile from './pages/PetProfile';
import Settings from './pages/Settings';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PetProvider>
          <BrowserRouter>
            <Routes>
              {/* Public landing */}
              <Route path="/" element={<Home />} />

              {/* Auth pages */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>

              {/* Register pet (needs auth context but own layout) */}
              <Route path="/register-pet" element={<RegisterPet />} />

              {/* Protected dashboard routes */}
              <Route path="/dashboard/:petId" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="health" element={<Health />} />
                <Route path="activity" element={<Activity />} />
                <Route path="behaviour" element={<Behaviour />} />
                <Route path="food-water" element={<FoodWater />} />
                <Route path="pet-center" element={<PetCenter />} />
                <Route path="alerts" element={<Alerts />} />
                <Route path="device" element={<Device />} />
                <Route path="profile" element={<PetProfile />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* Fallback redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </PetProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
