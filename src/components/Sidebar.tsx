import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { 
  Car, 
  Map, 
  Wrench, 
  DollarSign, 
  Settings, 
  LogOut 
} from 'lucide-react';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const { hasRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <Car className="logo-icon" />
        <h2>Flotas EPS</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {hasRole(['ADMINISTRADOR', 'OPERADOR']) && (
            <>
              <li>
                <NavLink to="/core" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  <Settings className="nav-icon" />
                  <span>Core / Maestros</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/movimiento" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  <Map className="nav-icon" />
                  <span>Operación y Tráfico</span>
                </NavLink>
              </li>
            </>
          )}

          {hasRole(['ADMINISTRADOR', 'MECANICO']) && (
            <li>
              <NavLink to="/mantenimiento" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Wrench className="nav-icon" />
                <span>Mantenimiento</span>
              </NavLink>
            </li>
          )}

          {hasRole(['ADMINISTRADOR']) && (
            <li>
              <NavLink to="/costos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <DollarSign className="nav-icon" />
                <span>Control de Costos</span>
              </NavLink>
            </li>
          )}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
};
