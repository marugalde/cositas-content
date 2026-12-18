import 'dotenv/config'
import { readFile, writeFile } from 'node:fs/promises'

// ==========================================
// ENVIRONMENT CONFIGURATION
// ==========================================
const getEnv = (key, isRequired = true, defaultVal = '') => {
  const value = process.env[key]
  if (isRequired && (value === undefined || value.trim() === '')) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value !== undefined ? value : defaultVal
}

const config = {
  sourceUrl: getEnv('SOURCE_URL'),
  targetFile: getEnv('TARGET_FILE'),
  sectionTitle: getEnv('SECTION_TITLE'),
  x: getEnv('PATTERN_X'),
  y: getEnv('PATTERN_Y'),
  xOccurrence: parseInt(getEnv('X_OCCURRENCE', false, '1'), 10),
  yOccurrence: parseInt(getEnv('Y_OCCURRENCE', false, '1'), 10),
  fileStart: getEnv('FILE_START'),
  fileEnd: getEnv('FILE_END')
}

// ==========================================
// CORE FUNCTIONS (Const Arrow Functions)
// ==========================================
const findNthOccurrence = (text, pattern, occurrence, fromIndex = 0) => {
  if (!pattern) throw new Error('Extraction pattern cannot be empty')
  if (!Number.isInteger(occurrence) || occurrence < 1) {
    throw new Error('Occurrence must be a positive integer (1-based)')
  }

  let index = fromIndex
  for (let count = 1; count <= occurrence; count++) {
    index = text.indexOf(pattern, index)
    if (index === -1) return -1
    if (count < occurrence) index += pattern.length
  }
  return index
}

const extractSection = (markdown, heading) => {
  if (!heading) throw new Error('sectionTitle cannot be empty')

  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const headingRegex = new RegExp(`^${escaped}\\s*$`, 'm')
  const match = headingRegex.exec(markdown)
  if (!match) throw new Error(`Section heading not found: ${heading}`)

  const start = match.index
  const headingLevel = (heading.match(/^#+/) || [''])[0].length
  if (headingLevel < 1 || headingLevel > 6) {
    throw new Error(
      'sectionTitle must be a Markdown ATX heading (# through ######)'
    )
  }

  const remaining = markdown.slice(start + match[0].length)
  const nextHeadingRegex = /^#{1,6}\s+.*$/gm
  let nextHeading
  let sectionEnd = markdown.length

  while ((nextHeading = nextHeadingRegex.exec(remaining)) !== null) {
    const level = nextHeading[0].match(/^#+/)[0].length
    if (level <= headingLevel) {
      sectionEnd = start + match[0].length + nextHeading.index
      break
    }
  }

  return { text: markdown.slice(start, sectionEnd), start, end: sectionEnd }
}

// ==========================================
// EXECUTION (IIFE)
// ==========================================
;(async () => {
  try {
    // 1. Fetch source
    const response = await fetch(config.sourceUrl)
    if (!response.ok)
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    const markdown = await response.text()

    // 2. Scope extraction to the unique heading's section
    const section = extractSection(markdown, config.sectionTitle)

    // 3. Find the configured occurrence of x in this section
    const start = findNthOccurrence(section.text, config.x, config.xOccurrence)
    if (start === -1) {
      throw new Error(
        `Pattern X occurrence ${config.xOccurrence} not found in section: ${config.sectionTitle}`
      )
    }

    // 4. Find configured occurrence of y after the selected x
    const end = findNthOccurrence(
      section.text,
      config.y,
      config.yOccurrence,
      start + config.x.length
    )
    if (end === -1) {
      throw new Error(
        `Pattern Y occurrence ${config.yOccurrence} not found after selected X in section: ${config.sectionTitle}`
      )
    }
    if (end < start + config.x.length) {
      throw new Error('Selected Y occurs before the end of selected X')
    }

    // Slice up to 'end' to EXCLUDE y
    const extracted = section.text.slice(start, end).trim()

    // 5. Read target file
    const original = await readFile(config.targetFile, 'utf8')

    const startIndex = original.indexOf(config.fileStart)
    if (startIndex === -1)
      throw new Error(`FILE_MARKER not found: "${config.fileStart}"`)

    const endIndex = original.indexOf(
      config.fileEnd,
      startIndex + config.fileStart.length
    )
    if (endIndex === -1)
      throw new Error(`FILE_MARKER_END not found: "${config.fileEnd}"`)

    // 6. Replace content between markers, preserving both markers
    const updated =
      original.slice(0, startIndex + config.fileStart.length) +
      '\n' +
      extracted +
      '\n' +
      original.slice(endIndex)

    await writeFile(config.targetFile, updated, 'utf8')

    console.log(
      `✅ File updated successfully (section: "${config.sectionTitle}")`
    )
  } catch (err) {
    console.error('❌ Script failed:', err.message)
    process.exit(1)
  }
})()
