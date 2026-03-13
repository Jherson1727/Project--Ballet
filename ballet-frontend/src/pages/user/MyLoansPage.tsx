import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Prestamo } from '../../types/data';
import { api } from '../../services/api';

function MyLoansPage() {
  const [prestamos, setPrestamos] = useState<Prestamo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadPrestamos();
  }, []);

  const loadPrestamos = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await api.get<Prestamo[]>(`/prestamo/bailarin/${user.id}`);
      setPrestamos(response.data || []);
    } catch (error) {
      console.error('Error loading prestamos:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoClass = (estado: string) => {
    switch (estado) {
      case 'pendiente': return 'status-pending';
      case 'aprobado': return 'status-approved';
      case 'rechazado': return 'status-rejected';
      case 'devuelto': return 'status-returned';
      default: return '';
    }
  };

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case 'pendiente': return 'Pendiente';
      case 'aprobado': return 'Aprobado';
      case 'rechazado': return 'Rechazado';
      case 'devuelto': return 'Devuelto';
      default: return estado;
    }
  };

  const filteredPrestamos = prestamos.filter(p => {
    if (filter === 'all') return true;
    return p.estado === filter;
  });

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="my-loans-page">
      <header>
        <Link to="/">← Volver al Catálogo</Link>
        <h1>Mis Préstamos</h1>
      </header>

      <div className="filters">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
        <button 
          className={filter === 'pendiente' ? 'active' : ''} 
          onClick={() => setFilter('pendiente')}
        >
          Pendientes
        </button>
        <button 
          className={filter === 'aprobado' ? 'active' : ''} 
          onClick={() => setFilter('aprobado')}
        >
          Aprobados
        </button>
        <button 
          className={filter === 'devuelto' ? 'active' : ''} 
          onClick={() => setFilter('devuelto')}
        >
          Devueltos
        </button>
      </div>

      <div className="loans-list">
        {filteredPrestamos.length === 0 ? (
          <div className="no-loans">
            <p>No tienes préstamos registrados</p>
            <Link to="/" className="btn">Ver Catálogo</Link>
          </div>
        ) : (
          filteredPrestamos.map(prestamo => (
            <div key={prestamo.id} className="loan-card">
              <div className="loan-header">
                <span className="loan-code">Préstamo #{prestamo.id}</span>
                <span className={`loan-status ${getEstadoClass(prestamo.estado)}`}>
                  {getEstadoLabel(prestamo.estado)}
                </span>
              </div>
              <div className="loan-details">
                <p><strong>Fecha de solicitud:</strong> {new Date(prestamo.fechaSolicitud).toLocaleDateString()}</p>
                {prestamo.fechaDevolucion && (
                  <p><strong>Fecha de devolución:</strong> {new Date(prestamo.fechaDevolucion).toLocaleDateString()}</p>
                )}
                <p><strong>Vestuario:</strong> {prestamo.vestuarioNombre || prestamo.vestuarioId}</p>
                <p><strong>Función:</strong> {prestamo.funcionNombre || prestamo.funcionId}</p>
                {prestamo.observaciones && (
                  <p><strong>Observaciones:</strong> {prestamo.observaciones}</p>
                )}
              </div>
              {prestamo.estado === 'rechazado' && prestamo.observaciones && (
                <div className="rejection-reason">
                  <strong>Motivo:</strong> {prestamo.observaciones}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyLoansPage;
