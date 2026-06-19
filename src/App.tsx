import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { CoreProvider } from './features/core/CoreContext';
import { MovementProvider } from './features/movement/MovementContext';
import { MaintenanceProvider } from './features/maintenance/MaintenanceContext';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { Login } from './features/auth/Login';
import { MainLayout } from './layouts/MainLayout';
import { CoreDashboard } from './features/core/CoreDashboard';
import { MovementDashboard } from './features/movement/MovementDashboard';
import { MaintenanceDashboard } from './features/maintenance/MaintenanceDashboard';
import { CostsDashboard } from './features/costs/CostsDashboard';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <CoreProvider>
        <MovementProvider>
          <MaintenanceProvider>
            <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route index element={<Navigate to="/core" replace />} />
              
              <Route element={<ProtectedRoute allowedRoles={['ADMINISTRADOR', 'OPERADOR']} />}>
                <Route path="core" element={<CoreDashboard />} />
                <Route path="movimiento" element={<MovementDashboard />} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['ADMINISTRADOR', 'MECANICO']} />}>
                <Route path="mantenimiento" element={<MaintenanceDashboard />} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['ADMINISTRADOR']} />}>
                <Route path="costos" element={<CostsDashboard />} />
              </Route>

              {/* Ruta de fallback en caso de entrar a algo sin permisos */}
              <Route path="no-autorizado" element={
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                  <h2>No tienes permisos para ver esta sección</h2>
                </div>
              } />
            </Route>
          </Route>
        </Routes>
            </BrowserRouter>
          </MaintenanceProvider>
        </MovementProvider>
      </CoreProvider>
    </AuthProvider>
  );
}

export default App;
