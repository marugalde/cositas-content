import { readFile, writeFile } from 'node:fs/promises'

const sourceUrl =
    'https://raw.githubusercontent.com/fmhy/edit/refs/heads/main/docs/video.md'
const targetFile = './docs/guias/video/streaming.mdx'

// Section anchor: exact Markdown heading line, e.g. "# SECCIÓN B"
const sectionTitle = '## ▷ Live Sports'

// Extraction patterns (x is included; y is excluded)
const x = '***'
const y = '***'
const xOccurrence = 1 // 1-based occurrence inside the selected section
const yOccurrence = 1 // 1-based occurrence after the selected x

const fileStart = '### Webs Streaming'
const fileEnd = '## Posibles errores'

function findNthOccurrence(text, pattern, occurrence, fromIndex = 0) {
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

function extractSection(markdown, heading) {
    if (!heading) throw new Error('sectionTitle cannot be empty')

    // Match a heading as a complete line, not as a substring in body text.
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

    // End section before the next heading of the same or higher hierarchy.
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

// Fetch source
const response = await fetch(sourceUrl)
if (!response.ok) throw new Error(`HTTP ${response.status}`)

const markdown = await response.text()

// Scope extraction to the unique heading's section.
const section = extractSection(markdown, sectionTitle)

// Find the configured occurrence of x in this section.
const start = findNthOccurrence(section.text, x, xOccurrence)
if (start === -1) {
    throw new Error(
        `x occurrence ${xOccurrence} not found in section: ${sectionTitle}`
    )
}

// Find configured occurrence of y after the selected x. y is excluded.
const end = findNthOccurrence(section.text, y, yOccurrence, start + x.length)
if (end === -1) {
    throw new Error(
        `y occurrence ${yOccurrence} not found after selected x in section: ${sectionTitle}`
    )
}
if (end < start + x.length) {
    throw new Error('Selected y occurs before the end of selected x')
}

const extracted = section.text.slice(start, end + y.length).trim()

// Read target
const original = await readFile(targetFile, 'utf8')

const startIndex = original.indexOf(fileStart)
if (startIndex === -1) throw new Error('FILE_MARKER not found')

const endIndex = original.indexOf(fileEnd, startIndex + fileStart.length)
if (endIndex === -1) throw new Error('FILE_MARKER_END not found')

// Replace content between markers, preserving both markers
const updated =
    original.slice(0, startIndex + fileStart.length) +
    '\n' +
    extracted +
    '\n' +
    original.slice(endIndex)

await writeFile(targetFile, updated, 'utf8')

console.log(`File updated successfully (section: ${sectionTitle})`)
