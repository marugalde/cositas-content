# @Cositas content

Contenido editorial y material gráfico utilizado por el sitio Astro.
El proceso de sincronización (Render) sincroniza este repositorio antes de compilar la aplicación.

## Estructura

- `docs/` — páginas de Starlight, incluida la página de inicio y las categorías editoriales.
- `categories.json` — tarjetas de categorías y metadatos para redes sociales.
- `public/images/guias/` — imágenes de portada WebP publicadas.
- `artwork/` — archivos SVG originales y editables de esas portadas.

Mantén la categoría `ejemplo` fuera de este repositorio; esta categoría es gestionada por la aplicación.

La sincronización asigna estas rutas a `src/content/docs`, `src/data/categories.json`,
`public/images/guias/` y `artwork/`.

Los valores `image` de las categorías en `categories.json` y los valores `cover` del frontmatter de MDX
deben apuntar a archivos ubicados dentro de `public/images/guias/`.
