// Writes the finished page into dist/index.html, so search engines and link previews can read it.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const slot = '<div id="root"></div>'
const html = await readFile(file, 'utf8')
if (!html.includes(slot)) throw new Error('No empty #root in dist/index.html')
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log('Page written into dist/index.html')
