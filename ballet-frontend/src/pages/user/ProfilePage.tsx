import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bailarin } from '../../types/data';
import { api } from '../../services/api';

function ProfilePage() {
  const [user, setUser] = useState<Bailarin | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    genero: 'Otro',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      setFormData({
        nombre: userData.nombre || '',
        telefono: userData.telefono || '',
        genero: userData.genero || 'Otro',
      });
    }
    setLoading(false);
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/bailarin/${user?.id}`, formData);
      const updatedUser: Bailarin = {
        ...user!,
        nombre: formData.nombre,
        telefono: formData.telefono,
        genero: formData.genero as 'M' | 'F' | 'Otro',
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage({ type: 'success', text: 'Datos actualizados correctamente' });
      setEditing(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al actualizar datos' });
    }
  };

  const getGeneroLabel = (genero: string) => {
    switch (genero) {
      case 'M': return 'Masculino';
      case 'F': return 'Femenino';
      default: return 'Otro';
    }
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="profile-page">
      <header>
        <Link to="/">← Volver</Link>
        <h1>Mi Perfil</h1>
      </header>

      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <div className="profile-info">
        <div className="info-header">
          <div className="avatar">
            {user?.nombre?.[0] || 'U'}
          </div>
          <div>
            <h2>{user?.nombre || 'Usuario'}</h2>
            <p className="role">Bailarín</p>
            <span className={`status ${user?.activo ? 'activo' : 'inactivo'}`}>
              {user?.activo ? 'Activo' : 'Inactivo'}
            </span>
          </div>
        </div>

        <div className="info-details">
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Teléfono:</strong> {user?.telefono || '-'}</p>
          <p><strong>Género:</strong> {getGeneroLabel(user?.genero || 'Otro')}</p>
          <p><strong>Fecha de registro:</strong> {user?.creadoEn ? new Date(user.creadoEn).toLocaleDateString() : '-'}</p>
        </div>
      </div>

      <div className="profile-forms">
        <div className="form-section">
          <h3>Datos Personales</h3>
          {editing ? (
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Género</label>
                <select
                  value={formData.genero}
                  onChange={(e) => setFormData({ ...formData, genero: e.target.value })}
                >
                  <option value="M">Masculino</option>
                  <option value="F">Femenino</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <button type="submit">Guardar</button>
              <button type="button" className="cancel" onClick={() => setEditing(false)}>Cancelar</button>
            </form>
          ) : (
            <button onClick={() => setEditing(true)}>Editar Datos</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
