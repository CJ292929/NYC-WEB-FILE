/**
 * Build-time DOCX extraction script.
 * Run via: node scripts/extract-docs.mjs
 * Reads all .docx files in the project root and writes
 * structured Q&A data to src/data/docKnowledge.json
 */

import { createRequire } from 'module'
import { readdirSync, readFileSync, writeFileSync } from 'fs'
import { join, extname, dirname } from 'path'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const mammoth = require('mammoth')

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, '..')
const outputPath = join(projectRoot, 'src', 'data', 'docKnowledge.json')

async function extractDocx(filePath) {
  const buffer = readFileSync(filePath)
  const result = await mammoth.extractRawText({ buffer })
  return result.value
}

function parseEntries(text, source) {
  const entries = []
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)

  let currentQ = null
  let currentA = []

  const flushEntry = () => {
    if (currentQ && currentA.length > 0) {
      const answer = currentA.join(' ').trim()
      if (answer.length > 10) {
        entries.push({ question: currentQ, answer })
      }
    }
    currentQ = null
    currentA = []
  }

  for (const line of lines) {
    // Detect question lines: ends with ?, or Q: prefix, or numbered
    const isQuestion =
      line.endsWith('?') ||
      /^Q[\d.:\s]/i.test(line) ||
      /^\d+[\.\)]\s+.+\?$/.test(line)

    if (isQuestion) {
      flushEntry()
      currentQ = line
        .replace(/^Q[\d.:\s]+/i, '')
        .replace(/^\d+[\.\)]\s*/, '')
        .trim()
    } else if (/^A[\d.:\s]/i.test(line) && currentQ) {
      currentA.push(line.replace(/^A[\d.:\s]+/i, '').trim())
    } else if (currentQ) {
      currentA.push(line)
    }
  }

  flushEntry()

  // Fallback: if no Q&A pairs found, treat each non-trivial line as a fact
  if (entries.length === 0) {
    for (const line of lines) {
      if (line.length > 30) {
        entries.push({ content: line })
      }
    }
  }

  return entries
}

async function main() {
  const docxFiles = readdirSync(projectRoot).filter(
    f => extname(f) === '.docx' && !f.startsWith('~')
  )

  const results = []

  for (const file of docxFiles) {
    const filePath = join(projectRoot, file)
    console.log(`Extracting: ${file}`)

    try {
      const text = await extractDocx(filePath)
      const entries = parseEntries(text, file)
      results.push({ source: file, entries })
      console.log(`  → ${entries.length} entries`)
    } catch (err) {
      console.warn(`  ✗ Failed to extract ${file}:`, err.message)
    }
  }

  writeFileSync(outputPath, JSON.stringify(results, null, 2))
  console.log(`\nSaved to src/data/docKnowledge.json (${results.reduce((n, r) => n + r.entries.length, 0)} total entries)`)
}

main().catch(err => {
  console.error('Extraction failed:', err)
  // Write empty fallback so the build doesn't fail
  writeFileSync(outputPath, '[]')
})
