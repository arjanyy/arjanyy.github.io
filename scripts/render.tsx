// Publish a crawlable page alongside the bundled assets on the existing Pages branch.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import { App } from '../src/App'
const path = 'bundle/src/index.html'
const template = await readFile(path, 'utf8')
if (!template.includes('<!--portfolio-->')) throw Error('Missing root placeholder')
// Inline the small stylesheet so the first paint needs no second round trip.
const stylesheet = template.match(
  /<link rel="stylesheet" crossorigin href="\/(bundle\/assets\/[^"]+\.css)">/,
)
if (!stylesheet) throw Error('Vite did not produce the expected stylesheet')
const css = await readFile(stylesheet[1], 'utf8')
const html = template
  .replace(stylesheet[0], () => '<style>' + css + '</style>')
  .replace('<!--portfolio-->', () => renderToString(<App />))
await writeFile('index.html', html)
await rm(path)
await rm(stylesheet[1])
