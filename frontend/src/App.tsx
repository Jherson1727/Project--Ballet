import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleLogin = async () => {
    try {
      // conexión  servidor de Node.js
      const response = await axios.post('http://localhost:4000/api/auth/login', {
        email,
        password
      });
      //
      setMensaje(`¡Bienvenido! Conexión exitosa.`);
      console.log('Token recibido:', response.data.token);
    } catch (error: any) {
      // Si hay error (datos incorrectos o servidor apagado)
      setMensaje(error.response?.data?.message || 'Error de conexión con el servidor');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f4f4f9' }}>
      <h1 style={{ color: '#333' }}>Ballet-Page</h1>
      <p>Gestión de Inventario y Vestuario</p>
      
      <div style={{ border: '1px solid #ddd', padding: '30px', borderRadius: '12px', width: '320px', backgroundColor: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0 }}>Iniciar Sesión</h3>
        
        <input 
          type="email" 
          placeholder="admin@ballet.com" 
          style={{ display: 'block', marginBottom: '15px', width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <input 
          type="password" 
          placeholder="Contraseña" 
          style={{ display: 'block', marginBottom: '20px', width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button 
          onClick={handleLogin}
          style={{ width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Ingresar al Sistema
        </button>

        {mensaje && (
          <p style={{ 
            marginTop: '15px', 
            padding: '10px', 
            borderRadius: '5px',
            backgroundColor: mensaje.includes('Bienvenido') ? '#d4edda' : '#f8d7da',
            color: mensaje.includes('Bienvenido') ? '#155724' : '#721c24',
            textAlign: 'center',
            fontSize: '14px'
          }}>
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;