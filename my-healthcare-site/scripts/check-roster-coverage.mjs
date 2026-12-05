/**
 * Roster source-coverage check (local only; PT Files is never uploaded).
 * Run: node scripts/check-roster-coverage.mjs
 *
 * Fails when:
 *  - a file in PT Files is not mapped to a person below (new source to reconcile)
 *  - a mapped person has no entry in src/data/therapists.ts
 *  - slugs/ids are duplicated, or an image path points to a missing file
 */
import { existsSync, readdirSync, readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = join(root, 'PT Files')

// source filename -> roster slug (one person per file; verified by reading contents)
const SOURCES = {
  'Agnes Rivera Resume.pdf': 'agnes-rivera',
  'Angelica Japos Resume.doc': 'angelica-japos',
  'Blea Quilo-an Resume.docx': 'blea-quiloan',
  'Copy of Resume qipu li.docx': 'qipu-li',
  'Gilberto Andres Rivera.docx': 'gilberto-rivera',
  'Irish Angelle R. Malapit Resume.pdf': 'irish-malapit',
  'Ivan Rafael Villar Rivera PT Resume.pdf': 'ivan-rivera',
  'Jonathan Choi Resume.docx': 'jonathan-choi',
  'Julianne Bendita Resume.pdf': 'julianne-bendita',
  'Ken Erbvin Sosa Resume.pdf': 'ken-sosa',
  'Kisarne Louise Balbuena Resume.docx': 'kisarne-balbuena',
  'Mikaella Janina Gindap Resume.pdf': 'mikaella-gindap',
  'Rio Jus Pedro Espiritu II Resume.docx': 'rio-espiritu',
}

const data = readFileSync(join(root, 'src/data/therapists.ts'), 'utf8')
const entries = data.split(/\n  \{\n/).slice(1).map((block) => ({
  id: block.match(/\n?\s*id: '([^']+)'/)?.[1],
  slug: block.match(/slug: '([^']+)'/)?.[1],
  name: block.match(/name: '([^']+)'/)?.[1],
  image: block.match(/\n\s*image: '([^']+)'/)?.[1],
}))

const errors = []
const dup = (k) => entries.map((e) => e[k]).filter((v, i, a) => a.indexOf(v) !== i)
if (dup('id').length) errors.push(`duplicate ids: ${dup('id')}`)
if (dup('slug').length) errors.push(`duplicate slugs: ${dup('slug')}`)
for (const e of entries) {
  if (e.image && !existsSync(join(root, 'public', e.image))) errors.push(`missing image file for ${e.slug}: ${e.image}`)
}

if (existsSync(srcDir)) {
  const files = readdirSync(srcDir).filter((f) => /\.(pdf|docx?|rtf|txt|odt)$/i.test(f))
  for (const f of files) if (!SOURCES[f]) errors.push(`unreconciled source file: ${f}`)
  for (const f of Object.keys(SOURCES)) if (!files.includes(f)) errors.push(`mapped source missing from PT Files: ${f}`)
} else {
  console.log('PT Files folder not present; checking roster mapping only.')
}

const people = [...new Set(Object.values(SOURCES))]
for (const slug of people) {
  const e = entries.find((x) => x.slug === slug)
  if (!e) { errors.push(`no roster entry for source person: ${slug}`); continue }
  console.log(`ok  ${e.name.padEnd(32)} ${e.image ? 'photo' : 'blank'}`)
}
console.log(`source people: ${people.length} | roster entries: ${entries.length}`)
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('ROSTER COVERAGE PASS')
