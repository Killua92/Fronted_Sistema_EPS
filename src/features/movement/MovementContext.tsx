import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { mockMovements, mockFuelOrders } from '../../services/mocks/mockMovements';
import type { DailyMovement, FuelOrder } from '../../services/mocks/mockMovements';

interface MovementContextType {
  movements: DailyMovement[];
  fuelOrders: FuelOrder[];
  addMovement: (m: Omit<DailyMovement, 'id'>) => void;
  addFuelOrder: (f: Omit<FuelOrder, 'id'>) => void;
}

const MovementContext = createContext<MovementContextType | undefined>(undefined);

export const MovementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [movements, setMovements] = useState<DailyMovement[]>(mockMovements);
  const [fuelOrders, setFuelOrders] = useState<FuelOrder[]>(mockFuelOrders);

  const addMovement = (newMov: Omit<DailyMovement, 'id'>) => {
    const mov: DailyMovement = {
      ...newMov,
      id: Math.max(...movements.map(m => m.id), 0) + 1,
    };
    setMovements([mov, ...movements]); // Add to beginning
  };

  const addFuelOrder = (newOrder: Omit<FuelOrder, 'id'>) => {
    const order: FuelOrder = {
      ...newOrder,
      id: Math.max(...fuelOrders.map(f => f.id), 0) + 1,
    };
    setFuelOrders([order, ...fuelOrders]);
  };

  return (
    <MovementContext.Provider value={{ movements, fuelOrders, addMovement, addFuelOrder }}>
      {children}
    </MovementContext.Provider>
  );
};

export const useMovement = () => {
  const context = useContext(MovementContext);
  if (context === undefined) {
    throw new Error('useMovement debe ser usado dentro de MovementProvider');
  }
  return context;
};
