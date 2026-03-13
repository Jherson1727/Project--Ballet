import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CartItem, Funcion } from '../../types/data';
import { api } from '../../services/api';

function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [funciones, setFunciones] = useState<Funcion[]>([]);
  const [loading, setLoading] = useState(false);
  const [funcionId, setFuncionId] = useState<number>(0);
  const [observaciones, setObservaciones] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
    loadFunciones();
  }, []);

  const loadFunciones = async () => {
    try {
      const response = await api.get<Funcion[]>('/funcion');
      const funcionesActivas = (response.data || []).filter((f: Funcion) => 
        new Date(f.fecha) >= new Date()
      );
      setFunciones(funcionesActivas);
      if (funcionesActivas.length > 0) {
        setFuncionId(funcionesActivas[0].id);
      }
    } catch (err) {
      console.error('Error loading funciones:', err);
    }
  };

  const removeFromCart = (vestuarioId: number) => {
    const updated = cartItems.filter(item => item.vestuarioId !== vestuarioId);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (funcionId === 0) {
      setError('Debe seleccionar una función');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      for (const item of cartItems) {
        const prestamoData = {
          bailarinId: user.id,
          vestuarioId: item.vestuarioId,
          funcionId: funcionId,
          observaciones: observaciones,
        };

        await api.post('/prestamo', prestamoData);
      }
      
      setSuccess('Solicitud enviada exitosamente');
      localStorage.removeItem('cart');
      setCartItems([]);
      
      setTimeout(() => {
        window.location.href = '/my-loans';
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al enviar solicitud');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <Link to="/">← Volver al Catálogo</Link>
        <h1>Carrito de Préstamos</h1>
        <div className="empty-cart">
          <p>Tu carrito está vacío</p>
          <Link to="/" className="btn">Ver Catálogo</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Link to="/">← Volver al Catálogo</Link>
      <h1>Carrito de Préstamos</h1>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.vestuarioId} className="cart-item">
            <div className="item-image">
              {item.vestuario.imagen ? (
                <img src={item.vestuario.imagen} alt={item.vestuario.nombre} />
              ) : (
                <div className="no-image">Sin imagen</div>
              )}
            </div>
            <div className="item-info">
              <h3>{item.vestuario.nombre}</h3>
              <p>Género: {item.vestuario.genero}</p>
              <p>Talla: {item.vestuario.talla || 'Única'}</p>
              <p>Disponibles: {item.vestuario.cantidadDisponible}</p>
            </div>
            <button 
              className="remove-btn"
              onClick={() => removeFromCart(item.vestuarioId)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="cart-form">
        <h2>Confirmar Solicitud</h2>
        
        <div className="form-group">
          <label>Función</label>
          <select
            value={funcionId}
            onChange={(e) => setFuncionId(parseInt(e.target.value))}
            required
          >
            <option value={0}>Seleccionar función...</option>
            {funciones.map(funcion => (
              <option key={funcion.id} value={funcion.id}>
                {funcion.nombre} - {new Date(funcion.fecha).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Observaciones</label>
          <textarea
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
            placeholder="Observaciones adicionales (talla específica, color, etc.)..."
            maxLength={200}
            rows={3}
          />
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Enviando...' : 'Enviar Solicitud'}
        </button>
      </form>
    </div>
  );
}

export default CartPage;
