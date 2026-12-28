# Catálogo A La Par Espumosos

Catálogo web de espumantes (HTML, CSS y JavaScript sin librerías).

## Estructura
- `index.html` — página principal (portada, esencia, catálogo, filosofía, historia, contacto, pie)
- `css/estilos.css` — colores y tipografías en `:root`, secciones comentadas
- `js/productos.js` — los espumantes: textos, imagen y `link` de Tienda Nube
- `js/main.js` — arma las tarjetas del catálogo (normalmente no se toca)
- `img/` — botellas en PNG sin fondo, `esencia.jpg`, `legado.jpg`
- `privacidad.html`, `terminos.html`, `gracias.html`

## Activar la compra
En `js/productos.js`, pegá la URL del producto de Tienda Nube en `link`.
Vacío = botón "Próximamente disponible".

## Pendientes
- Datos resaltados en amarillo en `privacidad.html` y `terminos.html`
- Foto real de Gustavo Agostini Blanc de Blanc

## Íconos y redes
- `favicon.ico`, `icono-192.png`, `icono-512.png`, `apple-touch-icon.png` en la raíz
- `img/og-portada.jpg` (1200×630): imagen que aparece al compartir el link
- Si cambia la dirección del sitio, actualizar `og:url`, `og:image` y `canonical` en `index.html`

## Deploy
Netlify: conectar el repo (sin comando de build, carpeta raíz `/`).
El formulario de contacto usa Netlify Forms.
