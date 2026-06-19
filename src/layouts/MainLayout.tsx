import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../features/auth/AuthContext';
import './MainLayout.css';

export const MainLayout: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <div className="layout-container">
      <Sidebar />
      <main className="main-content">
        <header className="topbar glass fade-in">
          <div className="topbar-info">
            <h1>Panel de Control</h1>
            <p>Bienvenido al Sistema de Gestión de Flotas Vehiculares</p>
          </div>
          <div className="user-profile">
            <div className="avatar">{user?.nombreCompleto.charAt(0) || 'U'}</div>
            <div className="user-details">
              <span className="user-name">{user?.nombreCompleto || 'Usuario'}</span>
              <span className="user-role">{user?.role || 'Invitado'}</span>
            </div>
          </div>
        </header>
        <div className="page-content fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
