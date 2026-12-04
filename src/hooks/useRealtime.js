/**
 * useRealtime hook
 * ================
 * Wraps useSocket and updates the PetContext collar data in real-time.
 * Drop this into DashboardLayout or any page that needs live updates.
 */

import { useEffect } from 'react';
import { useSocket } from './useSocket';
import { usePet } from '../context/PetContext';

export const useRealtime = (petId) => {
  const { setCollarDataForPet } = usePet();

  const { isConnected } = useSocket(petId, (data) => {
    // When real collar data arrives, update PetContext
    // This replaces the mock interval in PetContext when backend is connected
    if (setCollarDataForPet) {
      setCollarDataForPet(petId, data);
    }
  });

  return { isConnected };
};
