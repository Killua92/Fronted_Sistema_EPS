import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { User } from './AuthContext';
import { Shield, Wrench, Map } from 'lucide-react';
import './Login.css';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: User['role']) => {
    // Generar usuario ficticio según el rol seleccionado
    const dummyUser: User = {
      id: Math.floor(Math.random() * 1000),
      nombreCompleto: role === 'ADMINISTRADOR' ? 'Administrador Principal' : role === 'OPERADOR' ? 'Operador de Ruta' : 'Mecánico Jefe',
      matriculaEps: `EPS-${Math.floor(Math.random() * 9000) + 1000}`,
      role,
    };
    
    login(dummyUser);
    
    // Redirigir según el rol
    if (role === 'MECANICO') {
      navigate('/mantenimiento');
    } else {
      navigate('/core');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass fade-in">
        <div className="login-header">
          <h2>Sistema EPS</h2>
          <p>Seleccione un rol simulado para ingresar</p>
        </div>

        <div className="roles-grid">
          <button className="role-btn admin" onClick={() => handleLogin('ADMINISTRADOR')}>
            <Shield className="role-icon" />
            <span>Administrador</span>
            <small>Acceso Total</small>
          </button>
          
          <button className="role-btn operador" onClick={() => handleLogin('OPERADOR')}>
            <Map className="role-icon" />
            <span>Operador</span>
            <small>Tráfico y Maestros</small>
          </button>
          
          <button className="role-btn mecanico" onClick={() => handleLogin('MECANICO')}>
            <Wrench className="role-icon" />
            <span>Mecánico</span>
            <small>Solo Mantenimiento</small>
          </button>
        </div>
      </div>
    </div>
  );
};
