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

## Extractor e inyector de secciones Markdown

Un script ligero de Node.js que obtiene una sección específica de un archivo Markdown remoto, extrae el texto delimitado por patrones personalizados y lo inserta en un archivo local entre marcadores predefinidos.

### ✨ Características

- **Extracción delimitada:** restringe la búsqueda de patrones a una sección específica identificada por un encabezado Markdown.
- **Selección de ocurrencias:** permite seleccionar la _N.ª_ aparición de los patrones de inicio y fin.
- **Límites precisos:** incluye el patrón de inicio (`x`) y excluye el patrón de fin (`y`) en el contenido final.
- **Inserción segura:** reemplaza el contenido situado entre los marcadores locales sin eliminar los propios marcadores.
- **Configuración mediante entorno:** se configura completamente mediante archivos `.env` o variables de entorno del sistema.

### 📋 Requisitos previos

- **Node.js** (se recomienda v18 o superior; se requiere v20.6.0 o superior si se utiliza la opción nativa `--env-file`).
- Paquete **dotenv** (si no se utiliza la carga nativa de variables de entorno de Node.js).

### 🚀 Instalación y configuración

1. **Instalar las dependencias** (si se utiliza el paquete `dotenv`):

   ```bash
   npm install dotenv
   ```

   _(Nota: si utilizas Node.js v20.6.0 o posterior, puedes omitir este paso y utilizar la opción nativa `--env-file` que se muestra en la sección Uso)._

2. **Configurar el entorno**:

   Copia el archivo de ejemplo y completa los valores necesarios:

   ```bash
   cp .env.example .env
   ```

   Abre `.env` y actualiza las variables para que coincidan con la URL remota, las rutas de los archivos locales y los patrones de extracción que necesites.

### ⚙️ Configuración

Toda la configuración se gestiona mediante variables de entorno. Consulta `.env.example` para ver la lista completa.

| Variable        | Descripción                                                                                      |
| :-------------- | :----------------------------------------------------------------------------------------------- |
| `SOURCE_URL`    | URL del archivo Markdown remoto.                                                                 |
| `TARGET_FILE`   | Ruta del archivo local que se actualizará.                                                       |
| `SECTION_TITLE` | Encabezado Markdown exacto (por ejemplo, `## Documentación de la API`) que delimita la búsqueda. |
| `PATTERN_X`     | Cadena que identifica el límite inicial. **(Se incluye en el resultado)**                        |
| `PATTERN_Y`     | Cadena que identifica el límite final. **(Se excluye del resultado)**                            |
| `X_OCCURRENCE`  | Qué aparición de `PATTERN_X` se utilizará (valor predeterminado: `1`).                           |
| `Y_OCCURRENCE`  | Qué aparición de `PATTERN_Y` posterior a `X` se utilizará (valor predeterminado: `1`).           |
| `FILE_START`    | Marcador del archivo local donde comienza la inserción.                                          |
| `FILE_END`      | Marcador del archivo local donde termina la inserción.                                           |

### 🏃 Uso

Ejecuta el script utilizando uno de los siguientes métodos:

#### Opción A: Usando `dotenv` (estándar)

```bash
node extract.js
```

#### Opción B: Usando Node.js nativo (v20.6.0 o posterior)

Si no quieres instalar `dotenv`, utiliza el cargador de archivos de entorno integrado en Node.js:

```bash
node --env-file=.env extract.js
```

#### Opción C: Usando variables de entorno del sistema (CI/CD)

Pasa las variables directamente mediante la línea de comandos:

```bash
SOURCE_URL="https://..." TARGET_FILE="./out.md" node extract.js
```

### 🧠 Cómo funciona

1. **Obtener:** descarga el archivo Markdown desde `SOURCE_URL`.
2. **Delimitar:** localiza `SECTION_TITLE` y aísla el contenido hasta encontrar el siguiente encabezado de igual o mayor jerarquía.
3. **Extraer:**
   - Busca la aparición indicada por `X_OCCURRENCE` de `PATTERN_X`.
   - Busca la aparición indicada por `Y_OCCURRENCE` de `PATTERN_Y` después de `X`.
   - Extrae el texto desde `X` (incluido) hasta `Y` (excluido).
4. **Insertar:**
   - Lee `TARGET_FILE`.
   - Localiza `FILE_START` y `FILE_END`.
   - Sustituye todo el contenido situado entre ambos marcadores por el texto extraído.
   - Guarda el archivo.

### 📝 Ejemplo

**Markdown remoto (`SOURCE_URL`)**

```markdown
# Introducción

Algo de texto aquí.

# SECCIÓN B

Introducción a la sección B.
<!-- EXTRACT_START -->

Este es el contenido que queremos extraer.
Ocupa varias líneas.
<!-- EXTRACT_END -->

Más texto en la sección B.

# Conclusión
```

**Archivo local (`TARGET_FILE`) - Antes de ejecutar**

```markdown
# Mi documentación local

<!-- AUTO-GENERATED-START -->

Contenido antiguo que será reemplazado.
<!-- AUTO-GENERATED-END -->

El final.
```

**Archivo local (`TARGET_FILE`) - Después de ejecutar el script**

```markdown
# Mi documentación local

<!-- AUTO-GENERATED-START -->
<!-- EXTRACT_START -->

Este es el contenido que queremos extraer.
Ocupa varias líneas.
<!-- AUTO-GENERATED-END -->

El final.
```

_(Nota: `PATTERN_Y` / `<!-- EXTRACT_END -->` se excluye del contenido insertado, tal como se establece en la configuración)._
