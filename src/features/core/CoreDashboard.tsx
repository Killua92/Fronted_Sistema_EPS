import React, { useState } from 'react';
import { useCore } from './CoreContext';
import { Search, Plus, Filter, MoreVertical, Trash2 } from 'lucide-react';
import { Modal } from '../../components/Modal';
import './CoreDashboard.css';

export const CoreDashboard: React.FC = () => {
  const { vehicles, addVehicle, deleteVehicle } = useCore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filterEstado, setFilterEstado] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    codigoPatrimonial: '',
    placa: '',
    marca: '',
    modelo: '',
    categoria: 'Pasajero',
    estado: 'Activo',
    anioFabricacion: new Date().getFullYear(),
    chasis: '',
    capacidadCargaKg: 0,
    asientosLugares: 5,
    potenciaHp: '',
    tipoCombustible: 'Gasolina'
  });

  const filteredVehicles = vehicles.filter(v => 
    (v.placa.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.codigoPatrimonial.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterEstado === '' || v.estado === filterEstado) &&
    (filterCategoria === '' || v.categoria === filterCategoria)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVehicle(formData);
    setIsModalOpen(false);
    // Reset form
    setFormData({
      codigoPatrimonial: '', placa: '', marca: '', modelo: '', 
      categoria: 'Pasajero', estado: 'Activo', anioFabricacion: new Date().getFullYear(),
      chasis: '', capacidadCargaKg: 0, asientosLugares: 5, potenciaHp: '', tipoCombustible: 'Gasolina'
    });
  };

  const getStatusBadge = (estado: string) => {
    switch(estado) {
      case 'Activo': return <span className="badge badge-success">{estado}</span>;
      case 'En Mantenimiento': return <span className="badge badge-warning">{estado}</span>;
      case 'Inactivo': return <span className="badge badge-danger">{estado}</span>;
      default: return <span className="badge">{estado}</span>;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Catálogo de Vehículos</h2>
          <p className="text-muted">Administración central de la flota patrimonial.</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          <span>Nuevo Vehículo</span>
        </button>
      </div>

      <div className="glass table-container">
        <div className="table-controls">
          <div className="search-bar">
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Buscar por placa o código..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-secondary" onClick={() => setIsFilterModalOpen(true)}>
            <Filter size={18} />
            <span>Filtros {(filterEstado || filterCategoria) && '*'}</span>
          </button>
        </div>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Placa</th>
                <th>Marca/Modelo</th>
                <th>Categoría</th>
                <th>Año</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.map((vehiculo) => (
                <tr key={vehiculo.id}>
                  <td className="font-semibold">{vehiculo.codigoPatrimonial}</td>
                  <td>{vehiculo.placa}</td>
                  <td>
                    <div>{vehiculo.marca}</div>
                    <div className="text-muted text-sm">{vehiculo.modelo}</div>
                  </td>
                  <td>{vehiculo.categoria}</td>
                  <td>{vehiculo.anioFabricacion}</td>
                  <td>{getStatusBadge(vehiculo.estado)}</td>
                  <td className="actions-cell">
                    <button className="action-btn" onClick={() => deleteVehicle(vehiculo.id)} title="Eliminar">
                      <Trash2 size={18} className="text-danger" />
                    </button>
                  </td>
                </tr>
              ))}
              
              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-state">
                    No se encontraron vehículos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Registrar Nuevo Vehículo">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Código Patrimonial</label>
            <input required type="text" className="form-control" value={formData.codigoPatrimonial} onChange={e => setFormData({...formData, codigoPatrimonial: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Placa de Rodaje</label>
            <input required type="text" className="form-control" value={formData.placa} onChange={e => setFormData({...formData, placa: e.target.value})} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Marca</label>
              <input required type="text" className="form-control" value={formData.marca} onChange={e => setFormData({...formData, marca: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Modelo</label>
              <input required type="text" className="form-control" value={formData.modelo} onChange={e => setFormData({...formData, modelo: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>Categoría</label>
            <select className="form-control" value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})}>
              <option value="Pasajero">Pasajero</option>
              <option value="Carga Mediana">Carga Mediana</option>
              <option value="Carga Pesada">Carga Pesada</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
            <button type="submit" className="btn-primary">Guardar Vehículo</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} title="Filtros Avanzados">
        <div className="form-group">
          <label>Estado del Vehículo</label>
          <select className="form-control" value={filterEstado} onChange={e => setFilterEstado(e.target.value)}>
            <option value="">Todos los estados</option>
            <option value="Activo">Activo</option>
            <option value="En Mantenimiento">En Mantenimiento</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>
        <div className="form-group">
          <label>Categoría</label>
          <select className="form-control" value={filterCategoria} onChange={e => setFilterCategoria(e.target.value)}>
            <option value="">Todas las categorías</option>
            <option value="Pasajero">Pasajero</option>
            <option value="Carga Mediana">Carga Mediana</option>
            <option value="Carga Pesada">Carga Pesada</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => { setFilterEstado(''); setFilterCategoria(''); setIsFilterModalOpen(false); }}>Limpiar Filtros</button>
          <button type="button" className="btn-primary" onClick={() => setIsFilterModalOpen(false)}>Ver Resultados</button>
        </div>
      </Modal>
    </div>
  );
};
