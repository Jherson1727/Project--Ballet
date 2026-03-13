import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

interface DashboardStats {
  totalCostumes: number;
  availableCostumes: number;
  onLoan: number;
  pendingLoans: number;
  activeUsers: number;
  overdueLoans: number;
}

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCostumes: 0,
    availableCostumes: 0,
    onLoan: 0,
    pendingLoans: 0,
    activeUsers: 0,
    overdueLoans: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await api.get<DashboardStats>('/dashboard/stats');
      setStats(response.data || {
        totalCostumes: 0,
        availableCostumes: 0,
        onLoan: 0,
        pendingLoans: 0,
        activeUsers: 0,
        overdueLoans: 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="admin-dashboard">
      <header>
        <Link to="/">← Ver Catálogo</Link>
        <h1>Panel de Administración</h1>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total de Vestuarios</h3>
          <p className="stat-number">{stats.totalCostumes}</p>
        </div>
        <div className="stat-card available">
          <h3>Unidades Disponibles</h3>
          <p className="stat-number">{stats.availableCostumes}</p>
        </div>
        <div className="stat-card on-loan">
          <h3>En Préstamo</h3>
          <p className="stat-number">{stats.onLoan}</p>
        </div>
        <div className="stat-card pending">
          <h3>Solicitudes Pendientes</h3>
          <p className="stat-number">{stats.pendingLoans}</p>
        </div>
        <div className="stat-card users">
          <h3>Bailarines Activos</h3>
          <p className="stat-number">{stats.activeUsers}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Acciones Rápidas</h2>
        <div className="actions-grid">
          <Link to="/admin/inventory" className="action-card">
            <span className="icon">📦</span>
            <span>Gestionar Inventario</span>
          </Link>
          <Link to="/admin/loans" className="action-card">
            <span className="icon">📋</span>
            <span>Gestionar Préstamos</span>
          </Link>
          <Link to="/admin/users" className="action-card">
            <span className="icon">👥</span>
            <span>Gestionar Bailarines</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
