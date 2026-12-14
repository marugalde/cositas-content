# @Cositas content

Editorial content and artwork consumed by the Astro site. Render syncs this
repository before building the app.

## Layout

- `docs/` — Starlight pages, including the home page and editorial categories.
- `categories.json` — category cards and social metadata.
- `public/images/guias/` — published WebP covers.
- `artwork/` — editable SVG sources for those covers.

Keep the `ejemplo` category out of this repository; it is maintained by the app.
The sync maps these paths to `src/content/docs`, `src/data/categories.json`,
`public/images/guias/` and `artwork/`.

Category `image` values in `categories.json` and `cover` values in MDX frontmatter
must point to files under `public/images/guias/`.
