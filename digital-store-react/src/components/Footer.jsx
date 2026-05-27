export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">pixel<span style={{ color: '#a5b4fc' }}>vault</span></a>
            <p>Tu tienda de recursos digitales de alta calidad para diseñadores y desarrolladores modernos.</p>
          </div>
          <div>
            <h4>Productos</h4>
            <ul>
              <li><a href="#">UI Kits</a></li>
              <li><a href="#">Plantillas</a></li>
              <li><a href="#">Cursos</a></li>
              <li><a href="#">Íconos</a></li>
            </ul>
          </div>
          <div>
            <h4>Empresa</h4>
            <ul>
              <li><a href="#">Acerca de</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Afiliados</a></li>
              <li><a href="#">Prensa</a></li>
            </ul>
          </div>
          <div>
            <h4>Soporte</h4>
            <ul>
              <li><a href="#">Centro de ayuda</a></li>
              <li><a href="#">Política de reembolso</a></li>
              <li><a href="#">Términos de uso</a></li>
              <li><a href="#">Privacidad</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 PixelVault. Hecho con ♥ — Proyecto académico desarrollado en React.
        </div>
      </div>
    </footer>
  );
}
