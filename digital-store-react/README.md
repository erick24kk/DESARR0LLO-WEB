# PixelVault — React

Landing page de tienda de productos digitales desarrollada con **React + Vite**.

## 🚀 Tecnología
- **React 18** con Hooks (`useState`)
- **Vite** como bundler/dev server
- CSS puro con variables CSS (sin frameworks)
- Componentes funcionales con JSX

## 📁 Estructura
```
src/
├── components/
│   ├── Navbar.jsx       # Navegación sticky con scroll suave
│   ├── Hero.jsx         # Sección principal con CTA
│   ├── Stats.jsx        # Barra de estadísticas
│   ├── Products.jsx     # Grilla de 6 productos con tarjetas
│   ├── Features.jsx     # Sección de beneficios
│   ├── ContactForm.jsx  # Formulario con validaciones
│   └── Footer.jsx       # Pie de página con enlaces
├── App.jsx              # Componente raíz
├── main.jsx             # Punto de entrada
└── index.css            # Estilos globales
```

## ▶️ Ejecutar en local
```bash
npm install
npm run dev
```

## 🏗️ Build para producción
```bash
npm run build
```

## ✅ Validaciones del formulario
- Nombre: mínimo 2 caracteres
- Email: formato válido con regex
- Producto: campo obligatorio (select)
- Mensaje: mínimo 10 caracteres
- Mensajes de error en tiempo real
- Mensaje de éxito al enviar

## 🌐 Despliegue
Recomendado: Vercel o Netlify
1. Sube el repositorio a GitHub
2. Conecta con Vercel/Netlify
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
