# Ballet-PI - Sistema de Gestión de Inventario

## Estructura del Proyecto
- `/backend`: Node.js + Express + TypeScript. Lógica de API y DB.
- `/frontend`: React + Vite + TypeScript. Interfaz de usuario.
- `/database`: Scripts de MySQL y modelos.
- `/docs`: Documentación y requerimientos de Trello.

## Cómo empezar
1. Clonar el repositorio.
2. Ejecutar `docker-compose up --build`.
3. El frontend estará en `localhost:5173` y la API en `localhost:4000`.

## Reglas de Git
- No subir cambios directamente a `main`.
- Crear una rama por cada tarjeta de Trello (ej: `feature/login-usuarios`).
- Verificar los **Criterios de Aceptación** antes de mover a "Revisión".


# Estructura del Proyecto

| Carpeta / Archivo | Descripción |
|-------------------|-------------|
| **/ballet-pi** | Carpeta raíz del proyecto |
| **/backend** (Node.js + Express + TypeScript) | Servidor y lógica del sistema |
| ├── /src | Código fuente del backend |
|    ├── /controllers | Lógica para Login y Gestión |
|    ├── /models | Modelos que reflejan la base de datos `bfc.sql` |
|    ├── /routes | Rutas de la API (`/api/usuarios`, `/api/vestuario`) |
|    ├── /middlewares | Seguridad, autenticación y JWT |
|    ├── server.ts | Archivo principal del servidor |
| ├── .env | Variables de entorno (`DB_USER`, `DB_PASSWORD`) |
| └── tsconfig.json | Configuración de TypeScript |
| **/frontend** (React + Vite + TypeScript) | Interfaz del usuario |
| ├── /src | Código fuente del frontend |
|    ├── /components | Componentes reutilizables (botones, formularios, navbar) |
|    ├── /hooks | Hooks personalizados |
|    ├── /services | Conexión con la API usando Axios o Fetch |
|    ├── /types | Interfaces TypeScript (`User`, `Costume`, `Loan`) |
|    ├── /views | Vistas principales (Login, Inventario, Catálogo) |
|    ├── App.tsx | Componente principal de React |
| └── vite.config.ts | Configuración de Vite |
| **README.md** | Guía de instalación y reglas del equipo |