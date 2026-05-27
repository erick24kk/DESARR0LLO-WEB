export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div>
            <div className="hero-badge">🚀 Más de 500 recursos digitales</div>
            <h1>
              Potencia tu trabajo con <em>activos digitales</em> de primera clase
            </h1>
            <p>
              Plantillas, UI kits, cursos y herramientas premium diseñadas para
              diseñadores, desarrolladores y creativos modernos.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => scrollTo('productos')}>
                Explorar productos
              </button>
              <button className="btn-outline" onClick={() => scrollTo('contacto')}>
                Contáctanos
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-mock">
              <div className="mock-tag">⭐ Más vendido</div>
              <div className="mock-title">UI Kit Pro — Dashboard</div>
              <div className="mock-price">
                $29 <span>$79</span>
              </div>
              <div className="mock-bar">
                <div className="mock-bar-fill"></div>
              </div>
              <div className="mock-meta">68 unidades vendidas de 100</div>
              <button className="mock-btn">Comprar ahora →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
