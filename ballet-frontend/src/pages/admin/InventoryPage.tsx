import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Vestuario } from '../../types/data';
import { api } from '../../services/api';

function InventoryPage() {
  const [vestuarios, setVestuarios] = useState<Vestuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenero, setFilterGenero] = useState('');
  const [selectedVestuario, setSelectedVestuario] = useState<Vestuario | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editData, setEditData] = useState({
    nombre: '',
    descripcion: '',
    talla: '',
    genero: 'Unisex',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    imagen: '',
  });

  useEffect(() => {
    loadVestuarios();
  }, []);

  const loadVestuarios = async () => {
    try {
      const response = await api.get<Vestuario[]>('/Vestuario');
      setVestuarios(response.data || []);
    } catch (error) {
      console.error('Error loading vestuarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/Vestuario', editData);
      loadVestuarios();
      setIsCreating(false);
      setEditData({
        nombre: '',
        descripcion: '',
        talla: '',
        genero: 'Unisex',
        cantidadTotal: 1,
        cantidadDisponible: 1,
        imagen: '',
      });
    } catch (error) {
      alert('Error al crear vestuario');
    }
  };

  const handleUpdate = async (vestuarioId: number) => {
    try {
      await api.put(`/Vestuario/${vestuarioId}`, editData);
      loadVestuarios();
      setSelectedVestuario(null);
    } catch (error) {
      alert('Error al actualizar vestuario');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Está seguro de eliminar este vestuario?')) return;
    try {
      await api.delete(`/Vestuario/${id}`);
      loadVestuarios();
    } catch (error) {
      alert('Error al eliminar');
    }
  };

  const filteredVestuarios = vestuarios.filter(v => {
    const matchesSearch = v.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenero = !filterGenero || v.genero === filterGenero;
    return matchesSearch && matchesGenero;
  });

  const getDisponibilidadClass = (disponible: number, total: number) => {
    if (disponible === 0) return 'status-agotado';
    if (disponible < total * 0.3) return 'status-bajo';
    return 'status-disponible';
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="inventory-page">
      <header>
        <Link to="/admin">← Panel Admin</Link>
        <h1>Gestión de Vestuarios</h1>
        <button onClick={() => setIsCreating(true)} className="btn-primary">
          + Nuevo Vestuario
        </button>
      </header>

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={filterGenero} onChange={(e) => setFilterGenero(e.target.value)}>
          <option value="">Todos los géneros</option>
          <option value="Hombre">Hombre</option>
          <option value="Mujer">Mujer</option>
          <option value="Unisex">Unisex</option>
        </select>
      </div>

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Talla</th>
              <th>Género</th>
              <th>Disponibles</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredVestuarios.map(vestuario => (
              <tr key={vestuario.id}>
                <td>{vestuario.id}</td>
                <td>{vestuario.nombre}</td>
                <td>{vestuario.descripcion || '-'}</td>
                <td>{vestuario.talla || '-'}</td>
                <td>{vestuario.genero}</td>
                <td>
                  <span className={`badge ${getDisponibilidadClass(vestuario.cantidadDisponible, vestuario.cantidadTotal)}`}>
                    {vestuario.cantidadDisponible}
                  </span>
                </td>
                <td>{vestuario.cantidadTotal}</td>
                <td>
                  <button 
                    onClick={() => {
                      setSelectedVestuario(vestuario);
                      setEditData({
                        nombre: vestuario.nombre,
                        descripcion: vestuario.descripcion || '',
                        talla: vestuario.talla || '',
                        genero: vestuario.genero,
                        cantidadTotal: vestuario.cantidadTotal,
                        cantidadDisponible: vestuario.cantidadDisponible,
                        imagen: vestuario.imagen || '',
                      });
                    }}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button onClick={() => handleDelete(vestuario.id)} className="btn-delete">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <p>Total: {filteredVestuarios.length} vestuarios</p>
      </div>

      {isCreating && (
        <div className="modal">
          <div className="modal-content">
            <h3>Nuevo Vestuario</h3>
            <form onSubmit={handleCreate}>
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
                <label>Descripción</label>
                <textarea
                  value={editData.descripcion}
                  onChange={(e) => setEditData({ ...editData, descripcion: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Talla</label>
                <input
                  type="text"
                  value={editData.talla}
                  onChange={(e) => setEditData({ ...editData, talla: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Género</label>
                <select
                  value={editData.genero}
                  onChange={(e) => setEditData({ ...editData, genero: e.target.value })}
                >
                  <option value="Hombre">Hombre</option>
                  <option value="Mujer">Mujer</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>
              <div className="form-group">
                <label>Cantidad Total</label>
                <input
                  type="number"
                  value={editData.cantidadTotal}
                  onChange={(e) => setEditData({ ...editData, cantidadTotal: parseInt(e.target.value) || 1 })}
                  min={1}
                />
              </div>
              <div className="form-group">
                <label>Cantidad Disponible</label>
                <input
                  type="number"
                  value={editData.cantidadDisponible}
                  onChange={(e) => setEditData({ ...editData, cantidadDisponible: parseInt(e.target.value) || 1 })}
                  min={0}
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Crear</button>
                <button type="button" onClick={() => setIsCreating(false)} className="btn-cancel">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedVestuario && (
        <div className="modal">
          <div className="modal-content">
            <h3>Editar Vestuario: {selectedVestuario.nombre}</h3>
            <form onSubmit={(e) => { e.preventDefault(); handleUpdate(selectedVestuario.id); }}>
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
                <label>Descripción</label>
                <textarea
                  value={editData.descripcion}
                  onChange={(e) => setEditData({ ...editData, descripcion: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Talla</label>
                <input
                  type="text"
                  value={editData.talla}
                  onChange={(e) => setEditData({ ...editData, talla: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Género</label>
                <select
                  value={editData.genero}
                  onChange={(e) => setEditData({ ...editData, genero: e.target.value })}
                >
                  <option value="Hombre">Hombre</option>
                  <option value="Mujer">Mujer</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>
              <div className="form-group">
                <label>Cantidad Total</label>
                <input
                  type="number"
                  value={editData.cantidadTotal}
                  onChange={(e) => setEditData({ ...editData, cantidadTotal: parseInt(e.target.value) || 1 })}
                  min={1}
                />
              </div>
              <div className="form-group">
                <label>Cantidad Disponible</label>
                <input
                  type="number"
                  value={editData.cantidadDisponible}
                  onChange={(e) => setEditData({ ...editData, cantidadDisponible: parseInt(e.target.value) || 0 })}
                  min={0}
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Guardar</button>
                <button type="button" onClick={() => setSelectedVestuario(null)} className="btn-cancel">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default InventoryPage;
