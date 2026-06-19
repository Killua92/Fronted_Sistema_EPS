export interface Vehicle {
  id: number;
  codigoPatrimonial: string;
  placa: string;
  chasis: string;
  anioFabricacion: number;
  capacidadCargaKg: number;
  asientosLugares: number;
  potenciaHp: string;
  tipoCombustible: string;
  estado: string;
  categoria: string;
  modelo: string;
  marca: string;
}

export const mockVehicles: Vehicle[] = [
  {
    id: 1,
    codigoPatrimonial: 'V-001',
    placa: 'ABC-123',
    chasis: 'CH-987654321',
    anioFabricacion: 2020,
    capacidadCargaKg: 500,
    asientosLugares: 5,
    potenciaHp: '120',
    tipoCombustible: 'Gasolina',
    estado: 'Activo',
    categoria: 'Pasajero',
    modelo: 'Corolla',
    marca: 'Toyota',
  },
  {
    id: 2,
    codigoPatrimonial: 'V-002',
    placa: 'XYZ-987',
    chasis: 'CH-123456789',
    anioFabricacion: 2018,
    capacidadCargaKg: 3500,
    asientosLugares: 3,
    potenciaHp: '250',
    tipoCombustible: 'Diesel',
    estado: 'En Mantenimiento',
    categoria: 'Carga Pesada',
    modelo: 'F-350',
    marca: 'Ford',
  },
  {
    id: 3,
    codigoPatrimonial: 'V-003',
    placa: 'LMN-456',
    chasis: 'CH-555555555',
    anioFabricacion: 2022,
    capacidadCargaKg: 1000,
    asientosLugares: 2,
    potenciaHp: '150',
    tipoCombustible: 'Diesel',
    estado: 'Inactivo',
    categoria: 'Carga Mediana',
    modelo: 'Hilux',
    marca: 'Toyota',
  },
  {
    id: 4,
    codigoPatrimonial: 'V-004',
    placa: 'PQR-321',
    chasis: 'CH-999999999',
    anioFabricacion: 2021,
    capacidadCargaKg: 800,
    asientosLugares: 7,
    potenciaHp: '180',
    tipoCombustible: 'Gasolina',
    estado: 'Activo',
    categoria: 'Pasajero',
    modelo: 'Explorer',
    marca: 'Ford',
  },
  {
    id: 5,
    codigoPatrimonial: 'V-005',
    placa: 'DEF-654',
    chasis: 'CH-111111111',
    anioFabricacion: 2019,
    capacidadCargaKg: 12000,
    asientosLugares: 2,
    potenciaHp: '400',
    tipoCombustible: 'Diesel',
    estado: 'Activo',
    categoria: 'Carga Pesada',
    modelo: 'FH',
    marca: 'Volvo',
  }
];
