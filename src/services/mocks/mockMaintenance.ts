export interface WorkOrder {
  id: number;
  numeroOrden: string;
  vehiculoId: string;
  tipoMantenimiento: 'Preventivo' | 'Correctivo';
  fechaEntrada: string;
  estado: 'Pendiente' | 'En Proceso' | 'Terminado';
  mecanicoAsignado: string;
  costoEstimadoUsd: number;
}

export const mockWorkOrders: WorkOrder[] = [
  {
    id: 1,
    numeroOrden: 'OS-1001',
    vehiculoId: 'V-002',
    tipoMantenimiento: 'Correctivo',
    fechaEntrada: '2023-10-24',
    estado: 'En Proceso',
    mecanicoAsignado: 'MEC-005 (Pedro Ruiz)',
    costoEstimadoUsd: 150.00
  },
  {
    id: 2,
    numeroOrden: 'OS-1002',
    vehiculoId: 'V-004',
    tipoMantenimiento: 'Preventivo',
    fechaEntrada: '2023-10-26',
    estado: 'Pendiente',
    mecanicoAsignado: 'Sin Asignar',
    costoEstimadoUsd: 80.00
  },
  {
    id: 3,
    numeroOrden: 'OS-0995',
    vehiculoId: 'V-001',
    tipoMantenimiento: 'Preventivo',
    fechaEntrada: '2023-10-20',
    estado: 'Terminado',
    mecanicoAsignado: 'MEC-002 (Ana Rojas)',
    costoEstimadoUsd: 120.00
  }
];
