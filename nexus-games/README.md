# Nexus Games

Tienda web de videojuegos desarrollada con **React** y **Vite**. Es un sitio estático (sin servidor): el catálogo, el carrito de compras y los favoritos funcionan en el navegador y se guardan con `localStorage`.

## Funciones

- Catálogo de videojuegos con búsqueda, categorías, ofertas, juegos gratis, próximos lanzamientos, novedades y noticias.
- Página de detalle de cada juego (video, ficha técnica, precios por plataforma y juegos relacionados).
- Carrito de compras y lista de favoritos que se conservan al recargar la página.
- Tema claro y oscuro.
- Formularios de inicio de sesión y registro (solo visuales).

## Tecnologías

- React
- Vite
- React Router (`HashRouter`)
- CSS puro y Font Awesome

## Cómo ejecutarlo

Requiere Node.js 18 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173/` en el navegador.

## Generar la versión estática

```bash
npm run build
npm run preview
```

La carpeta `dist/` contiene el sitio listo para publicar en Netlify, Vercel o GitHub Pages.

## Estructura

```
src/
├─ components/   Header, Footer, GameCard, paneles, menú lateral, modal
├─ context/      Tema, carrito y favoritos
├─ data/         juegos.js, detalles.json, noticias.js
├─ pages/        Home, Categoria, Ofertas, Detalle, Carrito, Login, ...
├─ styles/       Hojas de estilo
└─ utils/        Funciones auxiliares
public/img/      Imágenes del sitio
```

## Autor

Gianfranco · Taller de Programacion Web