import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';

// Configuración de variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares (El orden es importante)
// Permite que el puerto 5173 se comunique con este backend en el 4000 sin errores de seguridad
app.use(cors()); 
// Permite que Express entienda los datos enviados en formato JSON desde React
app.use(express.json()); 

// Montar las rutas
// Todas las rutas dentro de authRoutes tendrán el prefijo /api/auth
app.use('/api/auth', authRoutes);

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor Backend de Ballet-PI corriendo en http://localhost:${PORT}`);
});