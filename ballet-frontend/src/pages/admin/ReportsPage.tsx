import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

interface ReportData {
  mostRequested: any[];
  leastRequested: any[];
  topUsers: any[];
  damageReport: any[];
}

function ReportsPage() {
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState<ReportData>({
    mostRequested: [],
    leastRequested: [],
    topUsers: [],
    damageReport: [],
  });
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });
  const [category, setCategory] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (dateRange.startDate) params.append('startDate', dateRange.startDate);
      if (dateRange.endDate) params.append('endDate', dateRange.endDate);
      if (category) params.append('category', category);

      const response = await api.get<ReportData>(`/reports?${params.toString()}`);
      setReportData(response.data || {
        mostRequested: [],
        leastRequested: [],
        topUsers: [],
        damageReport: [],
      });
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = async (reportType: string) => {
    try {
      const params = new URLSearchParams();
      if (dateRange.startDate) params.append('startDate', dateRange.startDate);
      if (dateRange.endDate) params.append('endDate', dateRange.endDate);
      if (category) params.append('category', category);

      const response = await api.get(`/reports/export/${reportType}?${params.toString()}`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `reporte-${reportType}.xlsx`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('Error al exportar');
    }
  };

  return (
    <div className="reports-page">
      <header>
        <Link to="/admin">← Panel Admin</Link>
        <h1>Reportes y Estadísticas</h1>
      </header>

      <div className="filters">
        <div className="date-range">
          <label>Desde:</label>
          <input
            type="date"
            value={dateRange.startDate}
            onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
          />
        </div>
        <div className="date-range">
          <label>Hasta:</label>
          <input
            type="date"
            value={dateRange.endDate}
            onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Todas las categorías</option>
          <option value="Diablada">Diablada</option>
          <option value="Tinku">Tinku</option>
          <option value="Caporales">Caporales</option>
          <option value="Morenada">Morenada</option>
        </select>
        <button onClick={loadReports} className="btn-refresh">
          Actualizar
        </button>
      </div>

      {loading ? (
        <div className="loading">Generando reportes...</div>
      ) : (
        <div className="reports-grid">
          <div className="report-card">
            <div className="report-header">
              <h3>Prendas Más Solicitadas</h3>
              <button onClick={() => exportToExcel('most-requested')} className="btn-export">
                Exportar Excel
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Prenda</th>
                  <th>SKU</th>
                  <th>Solicitudes</th>
                </tr>
              </thead>
              <tbody>
                {reportData.mostRequested.map((item: any, idx: number) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.sku}</td>
                    <td>{item.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="report-card">
            <div className="report-header">
              <h3>Prendas Menos Solicitadas</h3>
              <button onClick={() => exportToExcel('least-requested')} className="btn-export">
                Exportar Excel
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Prenda</th>
                  <th>SKU</th>
                  <th>Solicitudes</th>
                </tr>
              </thead>
              <tbody>
                {reportData.leastRequested.map((item: any, idx: number) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.sku}</td>
                    <td>{item.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="report-card">
            <div className="report-header">
              <h3>Usuarios con Más Préstamos</h3>
              <button onClick={() => exportToExcel('top-users')} className="btn-export">
                Exportar Excel
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>CI</th>
                  <th>Préstamos</th>
                </tr>
              </thead>
              <tbody>
                {reportData.topUsers.map((item: any, idx: number) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.ci}</td>
                    <td>{item.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="report-card">
            <div className="report-header">
              <h3>Reporte de Daños</h3>
              <button onClick={() => exportToExcel('damages')} className="btn-export">
                Exportar Excel
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Prenda</th>
                  <th>Tipo Daño</th>
                  <th>Costo</th>
                </tr>
              </thead>
              <tbody>
                {reportData.damageReport.map((item: any, idx: number) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.damageType}</td>
                    <td>Bs. {item.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportsPage;
