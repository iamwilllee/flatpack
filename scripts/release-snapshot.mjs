// Freeze the installable files from a completed build. Existing snapshots are verified, never rewritten.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'

const root = path.resolve(import.meta.dirname, '..')
const dist = process.env.SNAPSHOT_DIST || path.join(root, 'dist')
const version = process.argv.slice(2).find(arg => arg !== '--verify') || JSON.parse(fs.readFileSync(path.join(root, 'package.json'))).version
if (!/^\d+\.\d+\.\d+$/.test(version)) throw Error('Expected a release version')
const origin = 'https://iamwilllee.github.io/flatpack'
const base = origin + '/v/' + version
const dest = path.join(root, 'public/v', version)
const exists = fs.existsSync(dest)
const verify = process.argv.includes('--verify')
if (verify && !exists) throw Error('Missing release snapshot ' + version)
fs.mkdirSync(path.dirname(dest), { recursive: true })
const output = exists ? dest : fs.mkdtempSync(path.join(path.dirname(dest), '.snapshot-'))
// Only expose a complete snapshot; remove staging output after a failed generation.
if (!exists) process.on('exit', () => fs.rmSync(output, { recursive: true, force: true }))
const files = ['registry.json', 'figma/flatpack-tokens.json', 'llms.txt', 'llms-full.txt',
  ...fs.readdirSync(path.join(dist, 'r')).filter(f => f.endsWith('.json')).map(f => 'r/' + f),
  ...fs.readdirSync(path.join(dist, 'docs')).filter(f => f.endsWith('.md')).map(f => 'docs/' + f)]
const hashes = {}
function save(name, data) {
  const file = path.join(output, name)
  if (exists) {
    if (!fs.readFileSync(file).equals(Buffer.from(data))) throw Error('Published snapshot differs: ' + file)
  } else {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, data)
  }
}
for (const file of files.sort()) {
  let content = fs.readFileSync(path.join(dist, file), 'utf8')
  for (const prefix of ['/r/', '/docs/', '/llms-full.txt']) content = content.replaceAll(origin + prefix, base + prefix)
  content = content.replaceAll('github.com/iamwilllee/flatpack/blob/main/', 'github.com/iamwilllee/flatpack/blob/v' + version + '/')
  save(file, content)
  hashes[file] = createHash('sha256').update(content).digest('hex')
}
const css = JSON.parse(fs.readFileSync(path.join(dist, 'r/flatpack-theme.json'))).files[0].content
save('flatpack.css', css)
hashes['flatpack.css'] = createHash('sha256').update(css).digest('hex')
if (fs.readFileSync(path.join(dist, 'docs/card.md'), 'utf8').includes(base + '/examples/chair.webp')) {
  const photo = fs.readFileSync(path.join(root, 'src/components/blocks/chair/walnut-linen.webp'))
  save('examples/chair.webp', photo)
  hashes['examples/chair.webp'] = createHash('sha256').update(photo).digest('hex')
}
save('manifest.json', JSON.stringify({ version, sha256: hashes }, null, 2) + '\n')
if (!exists) fs.renameSync(output, dest)
console.log((exists ? 'Verified' : 'Created') + ' snapshot ' + version)
