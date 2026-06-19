import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { mockVehicles } from '../../services/mocks/mockVehicles';
import type { Vehicle } from '../../services/mocks/mockVehicles';

interface CoreContextType {
  vehicles: Vehicle[];
  addVehicle: (v: Omit<Vehicle, 'id'>) => void;
  deleteVehicle: (id: number) => void;
}

const CoreContext = createContext<CoreContextType | undefined>(undefined);

export const CoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);

  const addVehicle = (newVehicle: Omit<Vehicle, 'id'>) => {
    const vehicle: Vehicle = {
      ...newVehicle,
      id: Math.max(...vehicles.map(v => v.id), 0) + 1,
    };
    setVehicles([...vehicles, vehicle]);
  };

  const deleteVehicle = (id: number) => {
    setVehicles(vehicles.filter(v => v.id !== id));
  };

  return (
    <CoreContext.Provider value={{ vehicles, addVehicle, deleteVehicle }}>
      {children}
    </CoreContext.Provider>
  );
};

export const useCore = () => {
  const context = useContext(CoreContext);
  if (context === undefined) {
    throw new Error('useCore debe ser usado dentro de CoreProvider');
  }
  return context;
};
