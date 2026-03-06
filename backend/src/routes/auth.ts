import { Router } from 'express';
import { login } from '../controllers/authController';

const router = Router();

// Ruta pública para el inicio de sesión
router.post('/login', login);

export default router;