import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bailarin } from '../../types/data';
import { api } from '../../services/api';

function UsersPage() {
  const [bailarines, setBailarines] = useState<Bailarin[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterActivo, setFilterActivo] = useState('');
  const [selectedBailarin, setSelectedBailarin] = useState<Bailarin | null>(null);
  const [editData, setEditData] = useState({ nombre: '', telefono: '', genero: '', activo: true });

  useEffect(() => {
    loadBailarines();
  }, []);

  const loadBailarines = async () => {
    try {
      const response = await api.get<Bailarin[]>('/bailarin');
      setBailarines(response.data || []);
    } catch (error) {
      console.error('Error loading bailarines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (bailarinId: number) => {
    try {
      await api.put(`/bailarin/${bailarinId}`, {
        nombre: editData.nombre,
        telefono: editData.telefono,
        genero: editData.genero,
        activo: editData.activo,
      });
      loadBailarines();
      setSelectedBailarin(null);
    } catch (error) {
      alert('Error al actualizar bailarín');
    }
  };

  const filteredBailarines = bailarines.filter(b => {
    const matchesSearch = 
      b.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesActivo = filterActivo === '' || 
      (filterActivo === 'activo' && b.activo) ||
      (filterActivo === 'inactivo' && !b.activo);
    return matchesSearch && matchesActivo;
  });

  const getGeneroLabel = (genero: string) => {
    switch (genero) {
      case 'M': return 'Masculino';
      case 'F': return 'Femenino';
      default: return 'Otro';
    }
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="users-page">
      <header>
        <Link to="/admin">← Panel Admin</Link>
        <h1>Gestión de Bailarines</h1>
      </header>

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por nombre o correo..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={filterActivo} onChange={(e) => setFilterActivo(e.target.value)}>
          <option value="">Todos los estados</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Género</th>
              <th>Estado</th>
              <th>Fecha Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredBailarines.map(bailarin => (
              <tr key={bailarin.id}>
                <td>{bailarin.id}</td>
                <td>{bailarin.nombre}</td>
                <td>{bailarin.email}</td>
                <td>{bailarin.telefono || '-'}</td>
                <td>{getGeneroLabel(bailarin.genero)}</td>
                <td>
                  <span className={`status-badge ${bailarin.activo ? 'activo' : 'inactivo'}`}>
                    {bailarin.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>{new Date(bailarin.creadoEn).toLocaleDateString()}</td>
                <td>
                  <button 
                    onClick={() => {
                      setSelectedBailarin(bailarin);
                      setEditData({ 
                        nombre: bailarin.nombre, 
                        telefono: bailarin.telefono || '', 
                        genero: bailarin.genero,
                        activo: bailarin.activo 
                      });
                    }}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedBailarin && (
        <div className="modal">
          <div className="modal-content">
            <h3>Editar Bailarín: {selectedBailarin.nombre}</h3>
            
            <div className="form-group">
              <label>Nombre</label>
              <input
                type="text"
                value={editData.nombre}
                onChange={(e) => setEditData({ ...editData, nombre: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Teléfono</label>
              <input
                type="text"
                value={editData.telefono}
                onChange={(e) => setEditData({ ...editData, telefono: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Género</label>
              <select
                value={editData.genero}
                onChange={(e) => setEditData({ ...editData, genero: e.target.value })}
              >
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label>Estado</label>
              <select
                value={editData.activo ? 'true' : 'false'}
                onChange={(e) => setEditData({ ...editData, activo: e.target.value === 'true' })}
              >
                <option value="true">Activo</option>
                <option value="false">Inactivo</option>
              </select>
            </div>

            <div className="modal-actions">
              <button onClick={() => handleUpdate(selectedBailarin.id)}>
                Guardar
              </button>
              <button 
                onClick={() => setSelectedBailarin(null)} 
                className="btn-cancel"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;
