# Liberatos Rock & Burger · Sitio web (demo)

Sitio de demostración para una hamburguesería real de Comas, Lima. Proyecto de portafolio hecho con **React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Zustand**.

> Proyecto independiente, sin afiliación oficial con el negocio. Las fotos son de la carta pública y de reseñas de Google Maps; se reemplazarán con fotos autorizadas por el dueño.

## Características
- Animaciones fluidas (revelado de titulares, parallax, tarjetas con inclinación 3D, marquesinas, lightbox compartido con `layoutId`), respetando `prefers-reduced-motion`.
- Carta interactiva con pestañas, buscador y carrito persistente que genera el pedido para **WhatsApp**.
- Estado "Abierto ahora" y Happy Hour calculados con la hora de Lima.
- Galería, calificación, mapa y cómo llegar.

## Ejecutar
```bash
npm install
npm run dev      # desarrollo
npm run build    # producción
```

## Despliegue
Conecta el repositorio a Vercel o Netlify (build: `npm run build`, salida: `dist`).
