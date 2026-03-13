import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Prestamo } from '../../types/data';
import { api } from '../../services/api';

function LoanApprovalsPage() {
  const [prestamos, setPrestamos] = useState<Prestamo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('pendiente');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadPrestamos();
  }, [filter]);

  const loadPrestamos = async () => {
    setLoading(true);
    try {
      const response = await api.get<Prestamo[]>('/prestamo');
      setPrestamos(response.data || []);
    } catch (error) {
      console.error('Error loading prestamos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEstado = async (prestamoId: number, nuevoEstado: string) => {
    setProcessing(true);
    try {
      await api.patch(`/prestamo/${prestamoId}/estado`, { estado: nuevoEstado });
      loadPrestamos();
    } catch (error) {
      alert('Error al actualizar estado');
    } finally {
      setProcessing(false);
    }
  };

  const filteredPrestamos = prestamos.filter(p => {
    if (filter === 'all') return true;
    return p.estado === filter;
  });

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

  return (
    <div className="loan-approvals-page">
      <header>
        <Link to="/admin">← Panel Admin</Link>
        <h1>Gestión de Préstamos</h1>
      </header>

      <div className="filters">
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
        <button 
          className={filter === 'rechazado' ? 'active' : ''} 
          onClick={() => setFilter('rechazado')}
        >
          Rechazados
        </button>
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
      </div>

      <div className="loans-list">
        {loading ? (
          <div className="loading">Cargando...</div>
        ) : filteredPrestamos.length === 0 ? (
          <div className="no-data">No hay préstamos</div>
        ) : (
          filteredPrestamos.map(prestamo => (
            <div key={prestamo.id} className="loan-card">
              <div className="loan-header">
                <span className="loan-code">Préstamo #{prestamo.id}</span>
                <span className={`status-badge ${getEstadoClass(prestamo.estado)}`}>
                  {getEstadoLabel(prestamo.estado)}
                </span>
              </div>
              
              <div className="loan-info">
                <p><strong>Bailarín:</strong> {prestamo.bailarinNombre || prestamo.bailarinId}</p>
                <p><strong>Vestuario:</strong> {prestamo.vestuarioNombre || prestamo.vestuarioId}</p>
                <p><strong>Función:</strong> {prestamo.funcionNombre || prestamo.funcionId}</p>
                <p><strong>Fecha Solicitud:</strong> {new Date(prestamo.fechaSolicitud).toLocaleDateString()}</p>
                {prestamo.fechaDevolucion && (
                  <p><strong>Fecha Devolución:</strong> {new Date(prestamo.fechaDevolucion).toLocaleDateString()}</p>
                )}
                {prestamo.observaciones && (
                  <p><strong>Observaciones:</strong> {prestamo.observaciones}</p>
                )}
              </div>

              <div className="loan-actions">
                {prestamo.estado === 'pendiente' && (
                  <>
                    <button 
                      onClick={() => handleUpdateEstado(prestamo.id, 'aprobado')}
                      disabled={processing}
                      className="btn-approve"
                    >
                      Aprobar
                    </button>
                    <button 
                      onClick={() => handleUpdateEstado(prestamo.id, 'rechazado')}
                      disabled={processing}
                      className="btn-reject"
                    >
                      Rechazar
                    </button>
                  </>
                )}
                {prestamo.estado === 'aprobado' && (
                  <button 
                    onClick={() => handleUpdateEstado(prestamo.id, 'devuelto')}
                    disabled={processing}
                    className="btn-deliver"
                  >
                    Registrar Devolución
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

export default LoanApprovalsPage;
