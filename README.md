# Sistema de Gestión de Flotas Vehiculares (EPS) - Frontend

Este repositorio contiene el código fuente del **Frontend interactivo** para el Sistema de Gestión de Flotas Vehiculares. El proyecto ha sido desarrollado como una plataforma robusta, diseñada bajo un esquema estético "Dark Mode Premium", orientada a digitalizar y automatizar los procesos logísticos y administrativos de una flota operativa.

## 🚀 Tecnologías y Herramientas

*   **Framework Core:** [React 18](https://reactjs.org/)
*   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode / VerbatimModuleSyntax)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Enrutamiento:** [React Router v6](https://reactrouter.com/)
*   **Iconografía:** [Lucide React](https://lucide.dev/)
*   **Estilos:** CSS3 Vanilla Puro (Manejo de variables globales, Flexbox/Grid y Glassmorphism)

## 🏗️ Arquitectura (Feature-Driven)

El proyecto está estructurado utilizando el patrón **Feature-Driven Architecture** (Arquitectura orientada a funcionalidades). Esto asegura que el sistema sea altamente escalable y fácil de mantener cuando se integre con el futuro backend (Node.js + PostgreSQL).

```text
src/
├── assets/           # Recursos estáticos (Imágenes, SVGs)
├── components/       # Componentes reutilizables UI (Ej: Modal interactivo, Sidebar)
├── features/         # Módulos principales del negocio
│   ├── auth/         # Lógica de Login, Contexto de Autenticación y Rutas Protegidas
│   ├── core/         # Catálogo de Vehículos (Maestros)
│   ├── costs/        # Dashboard de Analítica e Inteligencia Financiera
│   ├── maintenance/  # Tablero Kanban para Órdenes de Servicio
│   └── movement/     # Despacho diario y Órdenes de Abastecimiento
├── layouts/          # Estructuras de página (Ej: MainLayout con Menú Lateral)
├── services/         # Servicios de datos (Actualmente aloja la simulación de DB - Mocks)
└── main.tsx          # Punto de entrada de la aplicación
```

## 🧩 Módulos Principales y Funcionalidad

Actualmente, el sistema opera de manera **100% interactiva** utilizando memoria local (`React Context API`) para simular operaciones CRUD como si estuviera conectado a una base de datos real.

### 1. Control de Roles y Seguridad (`Auth`)
*   Pantalla de autenticación rápida.
*   **Rutas Protegidas:** Dependiendo del rol (`Administrador`, `Operador`, `Mecánico`), el sistema bloquea o permite el acceso a ciertos módulos.
*   **Barra de Navegación Dinámica:** Oculta pestañas que no corresponden a la jurisdicción del usuario logueado.

### 2. Core / Maestros (`Vehículos`)
*   Catálogo general de la flota.
*   **Buscador en tiempo real** por código patrimonial o placa.
*   **Filtros Avanzados** mediante ventanas modales (Estado y Categoría).
*   Formulario flotante para la creación y eliminación de vehículos en la tabla.

### 3. Operación y Tráfico (`Movimiento`)
*   Digitalización del formulario **MA 122 01 01** para Despachos Diarios.
*   Registro interactivo de **Órdenes de Abastecimiento** de combustible (MA 122 01 02).
*   Visualización del estado del vehículo (En Ruta, Retrasado, Completado).

### 4. Gestión de Mantenimiento (`OS`)
*   **Tablero Kanban Interactivo:** Las Órdenes de Servicio (OS) se organizan en columnas (Pendiente, En Proceso, Terminado).
*   Posibilidad de crear nuevas OS preventivas o correctivas asignando mecánicos y costos.
*   Transición fluida del estado de las tareas mediante botones de acción.

### 5. Inteligencia Analítica y Costos
*   Dashboard financiero de alto nivel.
*   Cálculo y visualización de indicadores críticos por vehículo:
    *   **CKV:** Costo por Kilómetro (Con gráficos de alerta dinámicos).
    *   **IUV:** Índice de Utilización.
    *   **CPA:** Costo Promedio Anual.

## ⚙️ Instrucciones de Instalación y Ejecución

Para correr este proyecto en un entorno de desarrollo local, sigue estos pasos:

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/Killua92/Fronted_Sistema_EPS.git
    cd Fronted_Sistema_EPS
    ```

2.  **Instalar las dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

4.  Abrir el navegador en `http://localhost:5173` (o el puerto indicado por la terminal).

## 🔮 Siguientes Pasos (Roadmap)
*   Reemplazar la capa de `services/mocks` por llamadas HTTP (Axios/Fetch).
*   Conectar la aplicación al entorno de Backend nativo en **Node.js y PostgreSQL**.
*   Implementar autenticación robusta mediante tokens JWT.
