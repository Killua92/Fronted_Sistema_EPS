# Sistema de Gestión de Flotas Vehiculares (EPS) - Frontend

Este proyecto contiene la arquitectura base y estructura de carpetas para el Frontend del Sistema de Gestión de Flotas Vehiculares, desarrollado en **React, Vite y TypeScript**, siguiendo un enfoque orientado a funcionalidades (*Feature-Driven Architecture*).

## Decisiones Arquitectónicas

1. **Stack Tecnológico:**
   - **React 18 + Vite:** Elegido por su altísimo rendimiento en desarrollo y tiempos de compilación mínimos.
   - **TypeScript:** Para proveer un tipado fuerte, predecir errores en tiempo de compilación y documentar intrínsecamente las estructuras de datos (interfaces y tipos) que vendrán desde el backend (Node.js puro + PostgreSQL).
   - **React Router DOM:** Manejo de rutas principales y sub-rutas anidadas por cada módulo.
   - **CSS Vanilla (Premium Dark Mode):** Optamos por CSS puro usando variables nativas (Custom Properties) para lograr un diseño "Glassmorphism" y modo oscuro exclusivo, evitando dependencias pesadas y garantizando fluidez con micro-animaciones.

2. **Estructura de Directorios:**
   La estructura está completamente alineada con el modelo conceptual de 4 módulos (Subesquemas) explicados previamente.
   - `src/layouts/`: Contiene el `MainLayout`, que incluye la barra lateral izquierda (`Sidebar.tsx`) y la barra superior (`Topbar`), proveyendo una navegación persistente.
   - `src/features/`: Aquí ocurre la magia modular. Cada submódulo tiene su propia carpeta, lo cual previene que el proyecto se vuelva un monolito inmanejable.
     - `core/`: Administración de Entidades Maestras (Vehículos, Empleados, Proveedores).
     - `movement/`: Operativo y Tráfico (Despacho diario, auditorías, abastecimiento).
     - `maintenance/`: Mantenimiento (Órdenes de servicio, repuestos, rastreo de llantas).
     - `costs/`: Costos e Inteligencia (Cálculo de IUV, CKV, análisis mensual).
   - `src/components/`: Para componentes 100% genéricos y reutilizables en cualquier módulo (ej. Sidebar, futuros Botones, Inputs).

## Relación con la Base de Datos (Backend Context)

Aunque este es el frontend, toda la estructura de navegación y los *dashboards* están pensados para consumir la base de datos de PostgreSQL en 3NF:
- Las pantallas del módulo **Core** alimentarán las tablas de catálogo (`marca_vehiculo`, `modelo_vehiculo`) y la tabla maestra pivote: `vehiculo`.
- Las pantallas de **Movimiento** están preparadas para simular e insertar en `movimiento_diario` (MA 122 01 01) y `orden_abastecimiento` (MA 122 01 02).
- Las pantallas de **Mantenimiento** se preparan para las relaciones complejas de 1:N entre `orden_servicio`, `tarjeta_mano_obra` y `orden_servicio_repuesto`.
- El módulo de **Costos** presentará gráficas y datos tabulares extraídos directamente de `costos_operacionales_mensuales`.

## Instalación y Ejecución

1. Clona o accede a la carpeta del proyecto.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

El proyecto está configurado para mostrar de forma inmediata la barra lateral interactiva y el enrutamiento a los *placeholders* de los 4 módulos principales con su estética de modo oscuro habilitada.
