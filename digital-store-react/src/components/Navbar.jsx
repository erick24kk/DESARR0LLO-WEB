export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <a href="#" className="logo">pixel<span>vault</span></a>
          <ul className="nav-links">
            <li><a href="#productos" onClick={e => { e.preventDefault(); scrollTo('productos'); }}>Productos</a></li>
            <li><a href="#caracteristicas" onClick={e => { e.preventDefault(); scrollTo('caracteristicas'); }}>Características</a></li>
            <li><a href="#contacto" onClick={e => { e.preventDefault(); scrollTo('contacto'); }}>Contacto</a></li>
          </ul>
          <button className="nav-cta" onClick={() => scrollTo('productos')}>Ver catálogo</button>
        </div>
      </div>
    </nav>
  );
}
