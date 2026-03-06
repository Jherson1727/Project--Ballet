import React, { useState } from 'react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recordar, setRecordar] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.mensaje); // Muestra "Usuario no encontrado" o "Contraseña incorrecta"
        return;
      }

      //  "Recordar mi usuario en el navegador"
      const storage = recordar ? localStorage : sessionStorage;
      storage.setItem('token', data.token);
      storage.setItem('rol', data.usuario.rol);

      //  "Redirigir al panel según rol"
      if (data.usuario.rol === 'admin') {
        window.location.href = '/admin-dashboard';
      } else {
        window.location.href = '/catalogo';
      }

    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Ballet-PI</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            className="w-full border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="recordar"
              className="mr-2"
              checked={recordar}
              onChange={(e) => setRecordar(e.target.checked)}
            />
            <label htmlFor="recordar">Recordar mi usuario</label>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
};