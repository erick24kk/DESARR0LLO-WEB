const products = [
  {
    emoji: '🎨',
    bg: '#f0f0ff',
    category: 'UI Kit',
    name: 'Dashboard Pro Kit',
    desc: '120+ componentes listos para usar en Figma y código React.',
    price: '$29',
    old: '$79',
  },
  {
    emoji: '⚡',
    bg: '#fff7ed',
    category: 'Plantilla',
    name: 'SaaS Landing Template',
    desc: 'Landing page completa para tu próximo producto SaaS.',
    price: '$19',
    old: '$49',
  },
  {
    emoji: '📚',
    bg: '#f0fdf4',
    category: 'Curso',
    name: 'React Avanzado 2025',
    desc: '40h de contenido sobre hooks, patrones y optimización.',
    price: '$49',
    old: '$120',
  },
  {
    emoji: '🎯',
    bg: '#fff0f6',
    category: 'Icono Pack',
    name: 'Stroke Icons 3K',
    desc: '3,000 íconos SVG en 6 estilos para cualquier proyecto.',
    price: '$15',
    old: '$40',
  },
  {
    emoji: '🔧',
    bg: '#f0f9ff',
    category: 'Herramienta',
    name: 'Dev Toolkit CLI',
    desc: 'Automatiza flujos de trabajo con scripts listos para producción.',
    price: '$24',
    old: '$60',
  },
  {
    emoji: '🌈',
    bg: '#fefce8',
    category: 'Sistema de diseño',
    name: 'Color System Pro',
    desc: 'Paletas semánticas con soporte dark mode y variables CSS.',
    price: '$12',
    old: '$35',
  },
];

export default function Products() {
  return (
    <section className="products" id="productos">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Catálogo</div>
          <h2>Productos más populares</h2>
          <p>Recursos digitales de alta calidad para acelerar tu flujo creativo y de desarrollo.</p>
        </div>
        <div className="products-grid">
          {products.map((p, i) => (
            <div className="product-card" key={i}>
              <div className="product-thumb" style={{ background: p.bg }}>
                {p.emoji}
              </div>
              <div className="product-body">
                <div className="product-category">{p.category}</div>
                <div className="product-name">{p.name}</div>
                <p className="product-desc">{p.desc}</p>
                <div className="product-footer">
                  <div className="product-price">
                    {p.price} <span className="old">{p.old}</span>
                  </div>
                  <button className="buy-btn">Comprar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
