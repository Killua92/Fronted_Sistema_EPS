import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { mockWorkOrders } from '../../services/mocks/mockMaintenance';
import type { WorkOrder } from '../../services/mocks/mockMaintenance';

interface MaintenanceContextType {
  workOrders: WorkOrder[];
  addWorkOrder: (w: Omit<WorkOrder, 'id'>) => void;
  updateOrderStatus: (id: number, status: 'Pendiente' | 'En Proceso' | 'Terminado') => void;
}

const MaintenanceContext = createContext<MaintenanceContextType | undefined>(undefined);

export const MaintenanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);

  const addWorkOrder = (newOrder: Omit<WorkOrder, 'id'>) => {
    const order: WorkOrder = {
      ...newOrder,
      id: Math.max(...workOrders.map(o => o.id), 0) + 1,
    };
    setWorkOrders([...workOrders, order]);
  };

  const updateOrderStatus = (id: number, status: 'Pendiente' | 'En Proceso' | 'Terminado') => {
    setWorkOrders(workOrders.map(o => o.id === id ? { ...o, estado: status } : o));
  };

  return (
    <MaintenanceContext.Provider value={{ workOrders, addWorkOrder, updateOrderStatus }}>
      {children}
    </MaintenanceContext.Provider>
  );
};

export const useMaintenance = () => {
  const context = useContext(MaintenanceContext);
  if (context === undefined) {
    throw new Error('useMaintenance debe ser usado dentro de MaintenanceProvider');
  }
  return context;
};
