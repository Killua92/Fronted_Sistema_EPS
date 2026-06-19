export interface DailyMovement {
  id: number;
  vehiculoId: string;
  conductorId: string;
  fecha: string;
  horaSalida: string;
  horaLlegada: string;
  kmSalida: number;
  kmLlegada: number;
  totalKm: number;
  estado: 'En Ruta' | 'Completado' | 'Retrasado';
}

export interface FuelOrder {
  id: number;
  numeroOrden: string;
  fecha: string;
  vehiculoId: string;
  tipoCombustible: string;
  galones: number;
  costoTotalUsd: number;
}

export const mockMovements: DailyMovement[] = [
  {
    id: 1,
    vehiculoId: 'V-001 (Toyota Corolla)',
    conductorId: 'EMP-012 (Juan Pérez)',
    fecha: '2023-10-25',
    horaSalida: '07:30',
    horaLlegada: '15:45',
    kmSalida: 45000,
    kmLlegada: 45120,
    totalKm: 120,
    estado: 'Completado',
  },
  {
    id: 2,
    vehiculoId: 'V-005 (Volvo FH)',
    conductorId: 'EMP-045 (Carlos Gómez)',
    fecha: '2023-10-26',
    horaSalida: '06:00',
    horaLlegada: '--:--',
    kmSalida: 120500,
    kmLlegada: 0,
    totalKm: 0,
    estado: 'En Ruta',
  },
  {
    id: 3,
    vehiculoId: 'V-002 (Ford F-350)',
    conductorId: 'EMP-022 (Luis Silva)',
    fecha: '2023-10-26',
    horaSalida: '08:15',
    horaLlegada: '--:--',
    kmSalida: 85200,
    kmLlegada: 0,
    totalKm: 0,
    estado: 'Retrasado',
  }
];

export const mockFuelOrders: FuelOrder[] = [
  {
    id: 1,
    numeroOrden: 'ORD-5521',
    fecha: '2023-10-25',
    vehiculoId: 'V-001',
    tipoCombustible: 'Gasolina',
    galones: 12.5,
    costoTotalUsd: 45.50
  },
  {
    id: 2,
    numeroOrden: 'ORD-5522',
    fecha: '2023-10-26',
    vehiculoId: 'V-005',
    tipoCombustible: 'Diesel',
    galones: 40.0,
    costoTotalUsd: 140.00
  }
];
