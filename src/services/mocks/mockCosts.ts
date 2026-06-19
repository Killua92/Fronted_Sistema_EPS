export interface CostKPI {
  id: string;
  vehiculoId: string;
  mes: string;
  costoPorKilometro: number; // CKV
  indiceUtilizacion: number; // IUV
  rendimientoCombustible: number;
  costoPromedioAnual: number; // CPA
}

export const mockCostKPIs: CostKPI[] = [
  {
    id: 'K-001',
    vehiculoId: 'V-001 (Toyota Corolla)',
    mes: 'Octubre 2023',
    costoPorKilometro: 0.15,
    indiceUtilizacion: 0.85,
    rendimientoCombustible: 45.2,
    costoPromedioAnual: 3500.00
  },
  {
    id: 'K-002',
    vehiculoId: 'V-002 (Ford F-350)',
    mes: 'Octubre 2023',
    costoPorKilometro: 0.42,
    indiceUtilizacion: 1.15,
    rendimientoCombustible: 22.5,
    costoPromedioAnual: 8200.00
  },
  {
    id: 'K-003',
    vehiculoId: 'V-005 (Volvo FH)',
    mes: 'Octubre 2023',
    costoPorKilometro: 0.85,
    indiceUtilizacion: 1.40,
    rendimientoCombustible: 15.0,
    costoPromedioAnual: 15000.00
  }
];

export const globalStats = {
  totalCostoOperativo: 45200.50,
  promedioIuvGlobal: 1.05,
  tendenciaCosto: '+2.5%'
};
