import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginRequest, LoginResponse } from '../../types/data';
import { api } from '../../services/api';

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginRequest>({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Attempt login as bailarin first, then admin if it fails
    try {
      // 1. Try Bailarin
      try {
        const response = await api.post<LoginResponse>('/auth/login/bailarin', { 
          email: formData.email, 
          password: formData.password 
        });
        
        if (response.data) {
          handleLoginSuccess(response.data);
          return;
        }
      } catch (err) {
        // If not bailarin, try admin
        const response = await api.post<LoginResponse>('/auth/login/admin', { 
          usuario: formData.email, 
          password: formData.password 
        });
        
        if (response.data) {
          handleLoginSuccess(response.data);
          return;
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (data: LoginResponse) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('role', data.role);
    
    if (data.role === 'Admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Ballet Folklórico de Cochabamba</h1>
        <h2>Iniciar Sesión</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario o Correo Electrónico</label>
            <input
              type="text"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="juan@ejemplo.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" disabled={loading}>
            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>
        </form>
        
        <p className="register-info">
          El registro de nuevos bailarines es gestionado exclusivamente por la administración.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
