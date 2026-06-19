import React, { useState } from 'react';
import { mockCostKPIs, globalStats } from '../../services/mocks/mockCosts';
import type { CostKPI } from '../../services/mocks/mockCosts';
import { DollarSign, TrendingUp, Activity, BarChart3 } from 'lucide-react';
import { Modal } from '../../components/Modal';
import './CostsDashboard.css';

export const CostsDashboard: React.FC = () => {
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-header">
        <div>
          <h2>Inteligencia Analítica y Costos</h2>
          <p className="text-muted">Análisis financiero, IUV, CKV y CPA de la Flota.</p>
        </div>
      </div>

      {/* Global KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card glass">
          <div className="kpi-icon-wrapper i-primary">
            <DollarSign size={24} />
          </div>
          <div className="kpi-details">
            <span className="kpi-title">Costo Operativo Total</span>
            <span className="kpi-value">${globalStats.totalCostoOperativo.toLocaleString()}</span>
            <span className="kpi-trend text-danger">
              <TrendingUp size={14} /> {globalStats.tendenciaCosto} vs mes anterior
            </span>
          </div>
        </div>

        <div className="kpi-card glass">
          <div className="kpi-icon-wrapper i-success">
            <Activity size={24} />
          </div>
          <div className="kpi-details">
            <span className="kpi-title">IUV Promedio Global</span>
            <span className="kpi-value">{globalStats.promedioIuvGlobal}</span>
            <span className="kpi-trend text-success">Óptimo (&gt; 1.0)</span>
          </div>
        </div>
      </div>

      {/* Tabla Analítica */}
      <div className="glass panel mt-6">
        <div className="panel-header">
          <h3>Rendimiento por Vehículo</h3>
          <button className="btn-secondary btn-sm" onClick={() => setIsChartModalOpen(true)}>
            <BarChart3 size={16} /> Ver Gráficos
          </button>
        </div>
        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Vehículo</th>
                <th>Costo por Km (CKV)</th>
                <th>Índice Utilización (IUV)</th>
                <th>Rendimiento (Km/Gl)</th>
                <th>Costo Prom. Anual (CPA)</th>
              </tr>
            </thead>
            <tbody>
              {mockCostKPIs.map((kpi: CostKPI) => (
                <tr key={kpi.id}>
                  <td className="font-semibold">{kpi.vehiculoId}</td>
                  <td className="text-danger font-semibold">${kpi.costoPorKilometro.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${kpi.indiceUtilizacion >= 1 ? 'badge-success' : 'badge-warning'}`}>
                      {kpi.indiceUtilizacion.toFixed(2)}
                    </span>
                  </td>
                  <td>{kpi.rendimientoCombustible}</td>
                  <td className="text-muted">${kpi.costoPromedioAnual.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isChartModalOpen} onClose={() => setIsChartModalOpen(false)} title="Gráfico de Costos (CKV)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
          <p className="text-muted text-sm">Costo por Kilómetro (CKV) por vehículo. Valores más cercanos a $1.00 requieren atención.</p>
          {mockCostKPIs.map(kpi => {
            const percentage = Math.min((kpi.costoPorKilometro / 1.0) * 100, 100);
            return (
              <div key={kpi.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span className="font-semibold">{kpi.vehiculoId}</span>
                  <span className="text-danger font-semibold">${kpi.costoPorKilometro.toFixed(2)}/Km</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: 'rgba(51, 65, 85, 0.5)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: percentage > 75 ? 'var(--danger)' : 'var(--warning)', borderRadius: '5px' }}></div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="form-actions">
          <button type="button" className="btn-primary" onClick={() => setIsChartModalOpen(false)}>Cerrar</button>
        </div>
      </Modal>
    </div>
  );
};
