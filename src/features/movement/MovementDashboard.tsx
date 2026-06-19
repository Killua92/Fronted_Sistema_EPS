import React, { useState } from 'react';
import { useMovement } from './MovementContext';
import { MapPin, Clock, Fuel, CheckCircle, AlertTriangle, Plus } from 'lucide-react';
import { Modal } from '../../components/Modal';
import './MovementDashboard.css';

export const MovementDashboard: React.FC = () => {
  const { movements, fuelOrders, addMovement, addFuelOrder } = useMovement();
  
  const [isMovModalOpen, setIsMovModalOpen] = useState(false);
  const [isFuelModalOpen, setIsFuelModalOpen] = useState(false);

  // Form States
  const [movData, setMovData] = useState({
    vehiculoId: '', conductorId: '', fecha: new Date().toISOString().split('T')[0],
    horaSalida: '', horaLlegada: '', kmSalida: 0, kmLlegada: 0, totalKm: 0, estado: 'En Ruta' as const
  });

  const [fuelData, setFuelData] = useState({
    numeroOrden: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
    fecha: new Date().toISOString().split('T')[0],
    vehiculoId: '', tipoCombustible: 'Gasolina', galones: 0, costoTotalUsd: 0
  });

  const handleMovSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMovement({ ...movData, totalKm: movData.kmLlegada - movData.kmSalida });
    setIsMovModalOpen(false);
    setMovData({ vehiculoId: '', conductorId: '', fecha: new Date().toISOString().split('T')[0], horaSalida: '', horaLlegada: '', kmSalida: 0, kmLlegada: 0, totalKm: 0, estado: 'En Ruta' });
  };

  const handleFuelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFuelOrder(fuelData);
    setIsFuelModalOpen(false);
    setFuelData({ numeroOrden: `ORD-${Math.floor(Math.random() * 9000) + 1000}`, fecha: new Date().toISOString().split('T')[0], vehiculoId: '', tipoCombustible: 'Gasolina', galones: 0, costoTotalUsd: 0 });
  };

  const getStatusIcon = (estado: string) => {
    switch(estado) {
      case 'Completado': return <CheckCircle size={16} className="text-success" />;
      case 'En Ruta': return <MapPin size={16} className="text-accent" />;
      case 'Retrasado': return <AlertTriangle size={16} className="text-warning" />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-header">
        <div>
          <h2>Operación y Tráfico</h2>
          <p className="text-muted">Control en tiempo real de despachos y abastecimiento (Formularios MA 122).</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" onClick={() => setIsFuelModalOpen(true)}>
            <Fuel size={18} />
            <span>Nuevo Abastecimiento</span>
          </button>
          <button className="btn-primary" onClick={() => setIsMovModalOpen(true)}>
            <Plus size={18} />
            <span>Nuevo Despacho</span>
          </button>
        </div>
      </div>

      <div className="movement-grid">
        {/* Despachos Diarios */}
        <div className="glass panel">
          <div className="panel-header">
            <h3>Despachos Diarios</h3>
            <span className="badge badge-primary">{movements.length} Registros</span>
          </div>
          <div className="movement-list">
            {movements.map((mov) => (
              <div key={mov.id} className="movement-card">
                <div className="movement-card-header">
                  <span className="font-semibold">{mov.vehiculoId}</span>
                  <div className={`status-pill status-${mov.estado.toLowerCase().replace(' ', '-')}`}>
                    {getStatusIcon(mov.estado)}
                    <span>{mov.estado}</span>
                  </div>
                </div>
                <div className="movement-details">
                  <div className="detail-item">
                    <span className="text-muted text-sm">Conductor:</span>
                    <span>{mov.conductorId}</span>
                  </div>
                  <div className="detail-item">
                    <span className="text-muted text-sm">Horario:</span>
                    <span>{mov.horaSalida} - {mov.horaLlegada || '--:--'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="text-muted text-sm">Distancia:</span>
                    <span>{mov.totalKm > 0 ? `${mov.totalKm} km` : 'En curso'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Órdenes de Abastecimiento */}
        <div className="glass panel">
          <div className="panel-header">
            <h3>Últimos Abastecimientos</h3>
            <span className="badge badge-warning"><Fuel size={14}/> Combustible</span>
          </div>
          <div className="table-responsive">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Orden</th>
                  <th>Fecha</th>
                  <th>Vehículo</th>
                  <th>Galones</th>
                  <th>Total (USD)</th>
                </tr>
              </thead>
              <tbody>
                {fuelOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-semibold text-accent">{order.numeroOrden}</td>
                    <td>{order.fecha}</td>
                    <td>{order.vehiculoId}</td>
                    <td>{order.galones} gl</td>
                    <td className="font-semibold">${order.costoTotalUsd.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Despacho */}
      <Modal isOpen={isMovModalOpen} onClose={() => setIsMovModalOpen(false)} title="Nuevo Despacho (MA 122 01 01)">
        <form onSubmit={handleMovSubmit}>
          <div className="form-group">
            <label>Vehículo (ID o Placa)</label>
            <input required type="text" className="form-control" value={movData.vehiculoId} onChange={e => setMovData({...movData, vehiculoId: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Conductor</label>
            <input required type="text" className="form-control" value={movData.conductorId} onChange={e => setMovData({...movData, conductorId: e.target.value})} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Fecha</label>
              <input required type="date" className="form-control" value={movData.fecha} onChange={e => setMovData({...movData, fecha: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Hora Salida</label>
              <input required type="time" className="form-control" value={movData.horaSalida} onChange={e => setMovData({...movData, horaSalida: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>Km de Salida</label>
            <input required type="number" className="form-control" value={movData.kmSalida || ''} onChange={e => setMovData({...movData, kmSalida: Number(e.target.value)})} />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsMovModalOpen(false)}>Cancelar</button>
            <button type="submit" className="btn-primary">Registrar Despacho</button>
          </div>
        </form>
      </Modal>

      {/* Modal Abastecimiento */}
      <Modal isOpen={isFuelModalOpen} onClose={() => setIsFuelModalOpen(false)} title="Orden Abastecimiento (MA 122 01 02)">
        <form onSubmit={handleFuelSubmit}>
          <div className="form-group">
            <label>N° Orden</label>
            <input disabled type="text" className="form-control" value={fuelData.numeroOrden} />
          </div>
          <div className="form-group">
            <label>Vehículo (ID o Placa)</label>
            <input required type="text" className="form-control" value={fuelData.vehiculoId} onChange={e => setFuelData({...fuelData, vehiculoId: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Tipo de Combustible</label>
            <select className="form-control" value={fuelData.tipoCombustible} onChange={e => setFuelData({...fuelData, tipoCombustible: e.target.value})}>
              <option value="Gasolina">Gasolina</option>
              <option value="Diesel">Diesel</option>
              <option value="GNV">GNV</option>
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Galones</label>
              <input required type="number" step="0.01" className="form-control" value={fuelData.galones || ''} onChange={e => setFuelData({...fuelData, galones: Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label>Costo Total (USD)</label>
              <input required type="number" step="0.01" className="form-control" value={fuelData.costoTotalUsd || ''} onChange={e => setFuelData({...fuelData, costoTotalUsd: Number(e.target.value)})} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsFuelModalOpen(false)}>Cancelar</button>
            <button type="submit" className="btn-primary">Guardar Orden</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
