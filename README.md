# CV web — David Dominguez Carpio

Página estática para presentar tu CV y que reclutadores puedan contactarte.
Hecha con HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Cómo abrirla

Haz doble clic en `index.html`.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Todo el contenido de la página |
| `css/styles.css` | Estilos y versión para imprimir |
| `js/main.js` | Cambio de idioma (con `?lang=es` / `?lang=en` en la URL) y descarga del CV |
| `assets/` | Logos, capturas de proyectos, tipografías y el PDF del CV |

## Añadir el PDF del CV

Copia tu CV a `assets/David-Dominguez-Carpio-CV.pdf`.

- En la web publicada, el botón **Descargar CV** descarga ese PDF.
- Si el PDF no existe o abres la página con doble clic, el botón abre el diálogo de
  impresión: elige **Guardar como PDF** y obtendrás la versión imprimible de la página.

## Editar el contenido

Cada texto está escrito dos veces en `index.html`: en inglés con `lang="en"` y en
español con `lang="es"`. La página muestra el idioma activo y oculta el otro, así que
si cambias un texto, cambia también su traducción.

Para compartir un enlace en un idioma concreto, añade `?lang=es` o `?lang=en`
al final de la URL. El selector ES/EN de la página actualiza ese parámetro.

## Publicarla

Sube la carpeta completa a GitHub Pages, Netlify o Vercel. Son opciones gratuitas y
no requieren configuración para un sitio estático.
