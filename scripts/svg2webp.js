import { readdir, mkdir, stat } from 'node:fs/promises'
import { join, basename, extname } from 'node:path'
import sharp from 'sharp'

const [inputDir, outputDir] = process.argv.slice(2)

if (!inputDir || !outputDir) {
  console.error('Uso: node svg2webp.mjs <carpeta_origen> <carpeta_salida>')
  process.exit(1)
}

try {
  const info = await stat(inputDir)
  if (!info.isDirectory()) {
    throw new Error(`'${inputDir}' no es una carpeta válida.`)
  }

  // Lectura recursiva nativa de Node.js (Node >= 20.12)
  const entries = await readdir(inputDir, {
    recursive: true,
    withFileTypes: true
  })
  const svgFiles = entries.filter(
    (e) => e.isFile() && extname(e.name).toLowerCase() === '.svg'
  )

  if (svgFiles.length === 0) {
    console.log('No se encontraron archivos .svg.')
    process.exit(0)
  }

  console.log(`Convirtiendo ${svgFiles.length} archivos...\n`)

  for (const entry of svgFiles) {
    const relDir = entry.parentPath
      .slice(inputDir.length)
      .replace(/^[/\\]+/, '')
    const srcPath = join(inputDir, relDir, entry.name)
    const destDir = join(outputDir, relDir)
    const destPath = join(
      destDir,
      `${basename(entry.name, extname(entry.name))}.webp`
    )

    await mkdir(destDir, { recursive: true })

    // Conversión directa en memoria sin spawn ni binarios del sistema
    await sharp(srcPath).webp({ quality: 100 }).toFile(destPath)

    console.log(`✔ ${join(relDir, entry.name)} -> ${destPath}`)
  }

  console.log('\n¡Proceso completado!')
} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
}
