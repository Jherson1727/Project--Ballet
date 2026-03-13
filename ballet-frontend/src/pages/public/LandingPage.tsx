import { Link } from 'react-router-dom';

function LandingPage() {
  const getUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  };

  const getRole = () => {
    return localStorage.getItem('role');
  };

  const user = getUser();
  const role = getRole();

  return (
    <div className="landing-page">
      <header className="main-header">
        <h1>Ballet Folklórico de Cochabamba</h1>
        <nav>
          <Link to="/">Inicio</Link>
          {user && <Link to="/catalog">Catálogo</Link>}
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
            </>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2>Bienvenidos al Ballet Folklórico de Cochabamba</h2>
          <p>Preservando y promoviendo la riqueza cultural de Bolivia a través del arte de la danza</p>
        </div>
      </section>

      <section className="about-section">
        <h3>Sobre Nuestro Ballet</h3>
        <p>
          El Ballet Folklórico de Cochabamba es una institución cultural dedicada a la
          preservación y difusión de las danzas tradicionales bolivianas. Con más de
          décadas de trayectoria, nuestro ballet representa la diversidad cultural
          de nuestra región a través de trajes típicos elaborados con los más altos
          estándares de calidad y autenticidad.
        </p>
      </section>

      <section className="services-section">
        <h3>Nuestros Servicios</h3>
        <div className="services-grid">
          <div className="service-card">
            <h4>Préstamo de Trajes</h4>
            <p>
              Facilitamos trajes folklóricos authentic a bailarines, grupos y
              organizaciones culturales para presentaciones y eventos.
            </p>
          </div>
          <div className="service-card">
            <h4>Catálogo Virtual</h4>
            <p>
              Explora nuestra colección completa de trajes tradicionales desde
              la comodidad de tu hogar.
            </p>
          </div>
          <div className="service-card">
            <h4>Gestión de Préstamos</h4>
            <p>
              Sistema online para solicitar, aprobar y gestionar el préstamo
              de trajes de manera eficiente.
            </p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <h3>Información de Contacto</h3>
        <div className="info-grid">
          <div className="info-item">
            <h4>Dirección</h4>
            <p>Cochabamba, Bolivia</p>
          </div>
          <div className="info-item">
            <h4>Horario de Atención</h4>
            <p>Lunes a Viernes: 8:00 - 18:00</p>
            <p>Sábados: 9:00 - 13:00</p>
          </div>
          <div className="info-item">
            <h4>Contacto</h4>
            <p>Teléfono: +591 4XX XXXX</p>
            <p>Email: info@balletcochabamba.bo</p>
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <p>&copy; 2026 Ballet Folklórico de Cochabamba. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
