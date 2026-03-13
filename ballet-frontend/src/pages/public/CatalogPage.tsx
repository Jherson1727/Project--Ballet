import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Vestuario } from '../../types/data';
import { api } from '../../services/api';

function CatalogPage() {
  const [vestuarios, setVestuarios] = useState<Vestuario[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenero, setFilterGenero] = useState('');
  const [filterTalla, setFilterTalla] = useState('');
  const [loading, setLoading] = useState(true);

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

  const filteredVestuarios = vestuarios.filter(v => {
    const matchesSearch = v.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenero = !filterGenero || v.genero === filterGenero;
    const matchesTalla = !filterTalla || (v.talla && v.talla.toLowerCase().includes(filterTalla.toLowerCase()));
    const disponibles = v.cantidadDisponible > 0;
    return matchesSearch && matchesGenero && matchesTalla && disponibles;
  });

  const getUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  };

  const getRole = () => {
    return localStorage.getItem('role');
  };

  const user = getUser();
  const role = getRole();

  const addToCart = (vestuario: Vestuario) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const exists = cart.find((item: any) => item.vestuarioId === vestuario.id);
    if (!exists) {
      cart.push({ vestuarioId: vestuario.id, vestuario, cantidad: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Vestuario agregado al carrito');
    } else {
      alert('Este vestuario ya está en el carrito');
    }
  };

  const getDisponibilidadClass = (disponible: number) => {
    if (disponible === 0) return 'agotado';
    if (disponible <= 2) return 'pocas-unidades';
    return 'disponible';
  };

  if (loading) return <div className="loading">Cargando catálogo...</div>;

  return (
    <div className="catalog-page">
      <header className="main-header">
        <h1>Ballet Folklórico de Cochabamba</h1>
        <nav>
          <Link to="/">Catálogo</Link>
          {user ? (
            <>
              <Link to="/cart">Carrito</Link>
              <Link to="/my-loans">Mis Préstamos</Link>
              <Link to="/profile">Mi Perfil</Link>
              {role === 'Admin' && <Link to="/admin">Admin</Link>}
              <button onClick={() => { localStorage.clear(); window.location.href = '/login'; }}>
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Iniciar Sesión</Link>
              <Link to="/register">Registrarse</Link>
            </>
          )}
        </nav>
      </header>

      <div className="catalog-filters">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select value={filterGenero} onChange={(e) => setFilterGenero(e.target.value)}>
          <option value="">Todos los géneros</option>
          <option value="Hombre">Hombre</option>
          <option value="Mujer">Mujer</option>
          <option value="Unisex">Unisex</option>
        </select>
        
        <select value={filterTalla} onChange={(e) => setFilterTalla(e.target.value)}>
          <option value="">Todas las tallas</option>
          <option value="unica">Única</option>
          <option value="XS">XS</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
      </div>

      <div className="catalog-grid">
        {filteredVestuarios.length === 0 ? (
          <div className="no-results">No se encontraron vestuarios disponibles</div>
        ) : (
          filteredVestuarios.map(vestuario => (
            <div key={vestuario.id} className="costume-card">
              <div className="costume-image">
                {vestuario.imagen ? (
                  <img src={vestuario.imagen} alt={vestuario.nombre} />
                ) : (
                  <div className="no-image">Sin imagen</div>
                )}
              </div>
              <div className="costume-info">
                <h3>{vestuario.nombre}</h3>
                <p className="costume-genero">Género: {vestuario.genero}</p>
                <p className="costume-talla">Talla: {vestuario.talla || 'Única'}</p>
                <p className={`costume-status ${getDisponibilidadClass(vestuario.cantidadDisponible)}`}>
                  {vestuario.cantidadDisponible} disponibles
                </p>
                {user && role === 'Bailarin' && (
                  <button onClick={() => addToCart(vestuario)}>
                    Agregar al Carrito
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CatalogPage;
