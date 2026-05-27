const stats = [
  { number: '500+', label: 'Productos digitales' },
  { number: '12K+', label: 'Clientes satisfechos' },
  { number: '98%', label: 'Valoración positiva' },
  { number: '24/7', label: 'Soporte disponible' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
