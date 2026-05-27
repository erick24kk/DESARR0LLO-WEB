const features = [
  { icon: '🔐', title: 'Licencia de por vida', desc: 'Paga una vez y accede para siempre. Sin suscripciones ni cargos ocultos.' },
  { icon: '📦', title: 'Actualizaciones incluidas', desc: 'Recibe todas las actualizaciones futuras del producto de forma gratuita.' },
  { icon: '💬', title: 'Soporte prioritario', desc: 'Respuesta en menos de 24h de nuestro equipo de expertos.' },
  { icon: '🔄', title: 'Garantía 30 días', desc: 'Si no estás satisfecho, te devolvemos el dinero sin preguntas.' },
];

export default function Features() {
  return (
    <section className="features" id="caracteristicas">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Beneficios</div>
          <h2>¿Por qué elegirnos?</h2>
          <p>Compramos a creadores verificados y te garantizamos calidad en cada producto.</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
