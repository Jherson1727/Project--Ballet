# Ballet Folklórico de Cochabamba - Sistema de Inventario y Préstamos

Sistema de gestión de inventario y préstamos de vestuario para el Ballet Folklórico de Cochabamba.

## Tecnologías

### Frontend
- React 19
- TypeScript
- Vite
- React Router DOM
- Axios

### Backend
- ASP.NET Core 9
- Entity Framework Core
- SQL Server
- JWT Authentication
- BCrypt

## Estructura del Proyecto

```
├── ballet-frontend/     # Frontend React
│   ├── src/
│   │   ├── pages/       # Páginas del sistema
│   │   │   ├── auth/    # Login, Registro
│   │   │   ├── public/  # Catálogo público
│   │   │   ├── admin/   # Panel de administración
│   │   │   └── user/    # Área de usuario
│   │   ├── components/  # Componentes reutilizables
│   │   ├── services/    # Servicios API
│   │   ├── types/       # Tipos TypeScript
│   │   └── router/      # Configuración de rutas
│   └── package.json
│
└── ballet-api/          # Backend ASP.NET Core
    ├── Controllers/     # Controladores API
    ├── Models/          # Modelos de datos
    ├── Data/            # DbContext
    └── ballet-api.csproj
```

## Funcionalidades

### Usuarios Bailarines
- Registro e inicio de sesión
- Navegación por catálogo de vestuario
- Carrito de préstamos
- Solicitud de préstamos
- Historial de préstamos
- Perfil de usuario

### Administradores
- Dashboard con estadísticas
- Gestión de inventario (prendas)
- Aprobación de solicitudes
- Registro de devoluciones
- Gestión de reparaciones
- Reportes y estadísticas
- Gestión de usuarios

## Requisitos

- Node.js 18+
- .NET 9 SDK
- SQL Server

## Configuración

### Backend
1. Copiar `env.sample` a `.env`
2. Configurar la cadena de conexión a SQL Server
3. Ejecutar migraciones: `dotnet ef database update`
4. Ejecutar: `dotnet run`

### Frontend
1. Instalar dependencias: `npm install`
2. Ejecutar: `npm run dev`

## Documentación

Ver archivo `IL-PInternet-FL.md` en la carpeta de descargas para la especificación completa del proyecto.
