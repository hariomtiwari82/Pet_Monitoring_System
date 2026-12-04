import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockPets, mockCollarData } from '../utils/mockData';

const PetContext = createContext(null);

export const PetProvider = ({ children }) => {
  const [pets, setPets] = useState([]);
  const [activePetId, setActivePetId] = useState(null);
  const [collarData, setCollarData] = useState({});
  const [loading, setPetsLoading] = useState(false);

  // Load pets from localStorage or use mock data
  useEffect(() => {
    const saved = localStorage.getItem('pl_pets');
    if (saved) {
      setPets(JSON.parse(saved));
    } else {
      setPets(mockPets);
      localStorage.setItem('pl_pets', JSON.stringify(mockPets));
    }
    setCollarData(mockCollarData);
  }, []);

  // Simulate real-time collar data updates (replace with Socket.IO)
  useEffect(() => {
    const interval = setInterval(() => {
      setCollarData(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(petId => {
          const d = updated[petId];
          const activities = ['Walking', 'Running', 'Resting', 'Playing', 'Eating', 'Sleeping'];
          updated[petId] = {
            ...d,
            heartRate: Math.max(60, Math.min(130, d.heartRate + Math.floor(Math.random() * 7) - 3)),
            temperature: parseFloat((d.temperature + (Math.random() * 0.2 - 0.1)).toFixed(1)),
            steps: d.steps + Math.floor(Math.random() * 10),
            lastSync: new Date().toISOString(),
            // Occasionally change activity
            activity: Math.random() > 0.9 ? activities[Math.floor(Math.random() * activities.length)] : d.activity,
          };
        });
        return updated;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const activePet = pets.find(p => p._id === activePetId) || pets[0] || null;
  const activeCollar = activePet ? collarData[activePet._id] : null;

  // Add a new pet (called from RegisterPet page)
  const addPet = useCallback((petData) => {
    const newPet = {
      ...petData,
      _id: 'pet_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setPets(prev => {
      const updated = [...prev, newPet];
      localStorage.setItem('pl_pets', JSON.stringify(updated));
      return updated;
    });
    // Add mock collar data for new pet
    setCollarData(prev => ({
      ...prev,
      [newPet._id]: {
        petId: newPet._id,
        deviceId: petData.collarId,
        heartRate: 90,
        temperature: 38.2,
        activity: 'Resting',
        steps: 0,
        battery: 95,
        location: 'Home',
        wifiStrength: 'Good',
        isConnected: true,
        firmwareVersion: '1.0.0',
        lastSync: new Date().toISOString(),
        sleep: { hours: 0, minutes: 0 },
        calories: 0,
      },
    }));
    return newPet;
  }, []);

  const updatePet = useCallback((id, updates) => {
    setPets(prev => {
      const updated = prev.map(p => p._id === id ? { ...p, ...updates } : p);
      localStorage.setItem('pl_pets', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deletePet = useCallback((id) => {
    setPets(prev => {
      const updated = prev.filter(p => p._id !== id);
      localStorage.setItem('pl_pets', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Called by useRealtime hook when real Socket.IO data arrives
  const setCollarDataForPet = useCallback((petId, data) => {
    setCollarData(prev => ({
      ...prev,
      [petId]: { ...prev[petId], ...data },
    }));
  }, []);

  return (
    <PetContext.Provider value={{
      pets, activePet, activePetId, setActivePetId,
      collarData, activeCollar, loading,
      addPet, updatePet, deletePet, setCollarDataForPet,
    }}>
      {children}
    </PetContext.Provider>
  );
};

export const usePet = () => {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePet must be used within PetProvider');
  return ctx;
};
