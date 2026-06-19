import React, { useState } from 'react';
import { useMaintenance } from './MaintenanceContext';
import { Wrench, Settings, Plus, FileText } from 'lucide-react';
import { Modal } from '../../components/Modal';
import './MaintenanceDashboard.css';

export const MaintenanceDashboard: React.FC = () => {
  const { workOrders, addWorkOrder, updateOrderStatus } = useMaintenance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [osData, setOsData] = useState<{
    numeroOrden: string;
    vehiculoId: string;
    tipoMantenimiento: 'Preventivo' | 'Correctivo';
    fechaEntrada: string;
    estado: 'Pendiente' | 'En Proceso' | 'Terminado';
    mecanicoAsignado: string;
    costoEstimadoUsd: number;
  }>({
    numeroOrden: `OS-${Math.floor(Math.random() * 9000) + 1000}`,
    vehiculoId: '',
    tipoMantenimiento: 'Preventivo',
    fechaEntrada: new Date().toISOString().split('T')[0],
    estado: 'Pendiente',
    mecanicoAsignado: '',
    costoEstimadoUsd: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addWorkOrder(osData);
    setIsModalOpen(false);
    setOsData({
      numeroOrden: `OS-${Math.floor(Math.random() * 9000) + 1000}`, vehiculoId: '', tipoMantenimiento: 'Preventivo',
      fechaEntrada: new Date().toISOString().split('T')[0], estado: 'Pendiente', mecanicoAsignado: '', costoEstimadoUsd: 0
    });
  };

  const renderKanbanColumn = (title: string, status: 'Pendiente' | 'En Proceso' | 'Terminado') => {
    const orders = workOrders.filter(o => o.estado === status);
    return (
      <div className="kanban-column glass">
        <h4 className="kanban-title">{title} <span className="kanban-count">{orders.length}</span></h4>
        <div className="kanban-cards">
          {orders.map((order) => (
            <div key={order.id} className="kanban-card">
              <div className="k-header">
                <span className="font-semibold text-accent">{order.numeroOrden}</span>
                <span className={`k-type k-${order.tipoMantenimiento.toLowerCase()}`}>
                  {order.tipoMantenimiento}
                </span>
              </div>
              <div className="k-body">
                <div><strong>Vehículo:</strong> {order.vehiculoId}</div>
                <div><strong>Mecánico:</strong> {order.mecanicoAsignado || 'Sin Asignar'}</div>
                <div className="k-date"><FileText size={12}/> {order.fechaEntrada}</div>
              </div>
              <div className="k-actions mt-3" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', borderTop: '1px solid rgba(51, 65, 85, 0.5)', paddingTop: '0.5rem' }}>
                {status !== 'Pendiente' && (
                  <button className="btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => updateOrderStatus(order.id, 'Pendiente')}>Pendiente</button>
                )}
                {status !== 'En Proceso' && (
                  <button className="btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => updateOrderStatus(order.id, 'En Proceso')}>Proceso</button>
                )}
                {status !== 'Terminado' && (
                  <button className="btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => updateOrderStatus(order.id, 'Terminado')}>Terminado</button>
                )}
              </div>
            </div>
          ))}
          {orders.length === 0 && <div className="text-muted text-sm text-center py-4">Sin órdenes</div>}
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-header">
        <div>
          <h2>Gestión de Mantenimiento</h2>
          <p className="text-muted">Control de Órdenes de Servicio Internas y Externas.</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          <span>Nueva Orden (OS)</span>
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card glass">
          <Wrench className="text-accent" size={24} />
          <div className="stat-info">
            <span className="stat-value">{workOrders.filter(o => o.estado !== 'Terminado').length}</span>
            <span className="stat-label">Órdenes Activas</span>
          </div>
        </div>
        <div className="stat-card glass">
          <Settings className="text-warning" size={24} />
          <div className="stat-info">
            <span className="stat-value">{workOrders.length}</span>
            <span className="stat-label">Servicios Totales</span>
          </div>
        </div>
      </div>

      <div className="kanban-board mt-6">
        {renderKanbanColumn('Pendientes', 'Pendiente')}
        {renderKanbanColumn('En Proceso', 'En Proceso')}
        {renderKanbanColumn('Terminados', 'Terminado')}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nueva Orden de Servicio">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>N° Orden</label>
            <input disabled type="text" className="form-control" value={osData.numeroOrden} />
          </div>
          <div className="form-group">
            <label>Vehículo (ID o Placa)</label>
            <input required type="text" className="form-control" value={osData.vehiculoId} onChange={e => setOsData({...osData, vehiculoId: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Mecánico Asignado</label>
            <input required type="text" className="form-control" value={osData.mecanicoAsignado} onChange={e => setOsData({...osData, mecanicoAsignado: e.target.value})} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Tipo</label>
              <select className="form-control" value={osData.tipoMantenimiento} onChange={e => setOsData({...osData, tipoMantenimiento: e.target.value as 'Preventivo' | 'Correctivo'})}>
                <option value="Preventivo">Preventivo</option>
                <option value="Correctivo">Correctivo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Fecha Entrada</label>
              <input required type="date" className="form-control" value={osData.fechaEntrada} onChange={e => setOsData({...osData, fechaEntrada: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>Costo Estimado (USD)</label>
            <input required type="number" step="0.01" className="form-control" value={osData.costoEstimadoUsd || ''} onChange={e => setOsData({...osData, costoEstimadoUsd: Number(e.target.value)})} />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
            <button type="submit" className="btn-primary">Guardar OS</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
