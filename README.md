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
- Usuario de Instagram (`TU_USUARIO`) y mail en `index.html`
- Datos resaltados en amarillo en `privacidad.html` y `terminos.html`
- Foto real de Gustavo Agostini Blanc de Blanc

## Deploy
Netlify: conectar el repo (sin comando de build, carpeta raíz `/`).
El formulario de contacto usa Netlify Forms.
