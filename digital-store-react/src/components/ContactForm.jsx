import { useState } from 'react';

const initialForm = { nombre: '', email: '', producto: '', mensaje: '' };
const initialErrors = { nombre: '', email: '', producto: '', mensaje: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = { ...initialErrors };
    let valid = true;

    if (!form.nombre.trim() || form.nombre.trim().length < 2) {
      e.nombre = 'El nombre debe tener al menos 2 caracteres.';
      valid = false;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Ingresa un correo electrónico válido.';
      valid = false;
    }
    if (!form.producto) {
      e.producto = 'Selecciona un producto de tu interés.';
      valid = false;
    }
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) {
      e.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
      valid = false;
    }

    setErrors(e);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 1200);
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-info">
            <div className="section-tag">Contacto</div>
            <h2>¿Tienes alguna pregunta?</h2>
            <p>
              Estamos aquí para ayudarte a encontrar el producto digital perfecto.
              Escríbenos y te responderemos en menos de 24 horas.
            </p>
            <div className="contact-detail">
              <div className="contact-icon">📧</div>
              <div><strong>Email</strong><br />hola@pixelvault.io</div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">💬</div>
              <div><strong>Chat en vivo</strong><br />Lunes a Viernes, 9am–6pm</div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">🌎</div>
              <div><strong>Soporte global</strong><br />Español, Inglés, Portugués</div>
            </div>
          </div>

          <div className="form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre completo *</label>
                  <input
                    id="nombre" name="nombre" type="text"
                    placeholder="Juan Pérez"
                    value={form.nombre} onChange={handleChange}
                    className={errors.nombre ? 'error' : ''}
                  />
                  {errors.nombre && <span className="field-error">{errors.nombre}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="juan@email.com"
                    value={form.email} onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="producto">Producto de interés *</label>
                <select
                  id="producto" name="producto"
                  value={form.producto} onChange={handleChange}
                  className={errors.producto ? 'error' : ''}
                >
                  <option value="">— Selecciona un producto —</option>
                  <option value="dashboard">Dashboard Pro Kit</option>
                  <option value="saas">SaaS Landing Template</option>
                  <option value="curso">React Avanzado 2025</option>
                  <option value="iconos">Stroke Icons 3K</option>
                  <option value="cli">Dev Toolkit CLI</option>
                  <option value="color">Color System Pro</option>
                  <option value="otro">Otro / Consulta general</option>
                </select>
                {errors.producto && <span className="field-error">{errors.producto}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Mensaje *</label>
                <textarea
                  id="mensaje" name="mensaje"
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  value={form.mensaje} onChange={handleChange}
                  className={errors.mensaje ? 'error' : ''}
                />
                {errors.mensaje && <span className="field-error">{errors.mensaje}</span>}
              </div>

              <button className="submit-btn" type="submit" disabled={loading}>
                {loading ? 'Enviando...' : 'Enviar mensaje →'}
              </button>

              {submitted && (
                <div className="success-msg">
                  ✅ ¡Mensaje enviado con éxito! Te responderemos pronto.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
