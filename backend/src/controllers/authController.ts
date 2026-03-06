import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db'; // conexión a MySQL

export const login = async (req: Request, res: Response): Promise<any> => {
  const { email, password } = req.body;

  try {
    // 1. Buscar al usuario
    const [rows]: any = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    const usuario = rows[0];

    // "Mensaje claro: usuario no encontrado" 
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    // 2. Verificar si está bloqueado 
    if (usuario.bloqueado_hasta && new Date(usuario.bloqueado_hasta) > new Date()) {
      return res.status(403).json({ mensaje: "Cuenta bloqueada temporalmente por múltiples intentos fallidos." });
    }

    // 3. Validar contraseña
    const passwordCorrecta = await bcrypt.compare(password, usuario.password);

    if (!passwordCorrecta) {
      const intentos = usuario.intentos_fallidos + 1;
      if (intentos >= 5) {
        // Bloquear por 15 minutos
        const bloqueo = new Date(Date.now() + 15 * 60000);
        await pool.query('UPDATE usuarios SET intentos_fallidos = ?, bloqueado_hasta = ? WHERE id = ?', [intentos, bloqueo, usuario.id]);
        return res.status(403).json({ mensaje: "Cuenta bloqueada tras 5 intentos fallidos." });
      } else {
        await pool.query('UPDATE usuarios SET intentos_fallidos = ? WHERE id = ?', [intentos, usuario.id]);
        return res.status(401).json({ mensaje: "Contraseña incorrecta" }); // Cumple tarea Trello
      }
    }

    // 4. Si es exitoso, resetear intentos y generar Token
    await pool.query('UPDATE usuarios SET intentos_fallidos = 0, bloqueado_hasta = NULL WHERE id = ?', [usuario.id]);

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol }, 
      process.env.JWT_SECRET || 'secreto_desarrollo', 
      { expiresIn: '8h' }
    );

    res.json({ token, usuario: { nombre: usuario.nombre, rol: usuario.rol } });

  } catch (error) {
    res.status(500).json({ mensaje: "Error en el servidor" });
  }
};