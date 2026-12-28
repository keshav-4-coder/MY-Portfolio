// Puts the projects that run in the browser into dist/live. The large runtimes come from npm, not from this repository.
import { cp, mkdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = new URL('../', import.meta.url)
const live = new URL('dist/live/', root)
const from = (path) => new URL(`node_modules/${path}`, root)

await mkdir(live, { recursive: true })
await cp(new URL('live/', root), live, { recursive: true, filter: (path) => !path.endsWith('.py') })

const files = {
  'python/': ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'].map((f) => `pyodide/${f}`),
  'xterm/': ['@xterm/xterm/css/xterm.css', '@xterm/xterm/lib/xterm.mjs', '@xterm/addon-fit/lib/addon-fit.mjs'],
}
for (const [folder, paths] of Object.entries(files)) {
  await mkdir(new URL(folder, live), { recursive: true })
  for (const path of paths) await cp(from(path), new URL(folder + path.split('/').pop(), live))
}
await mkdir(new URL('fonts/', live), { recursive: true })
await cp(from('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'), new URL('fonts/jetbrains-mono.woff2', live))
// PHP comes in two builds with the same file name. The page loads the one that the visitor's browser can run.
const php = { jspi: 'php-jspi.wasm', asyncify: 'php-asyncify.wasm' }
await mkdir(new URL('store/php/', live), { recursive: true })
for (const [kind, name] of Object.entries(php)) await cp(from(`@php-wasm/web-8-3/${kind}/8_3_37/php_8_3.wasm`), new URL(`store/php/${name}`, live))
const nameWasm = {
  name: 'name-wasm',
  setup: (esbuild) =>
    esbuild.onLoad({ filter: /(jspi|asyncify)[\\/]php_8_3\.js$/ }, async ({ path }) => ({
      contents: (await readFile(path, 'utf8')).replace('./8_3_37/php_8_3.wasm', `./${php[/jspi/.test(path) ? 'jspi' : 'asyncify']}`),
    })),
}
await build({
  entryPoints: [fileURLToPath(new URL('live/store/run.js', root))],
  outdir: fileURLToPath(new URL('store/', live)),
  bundle: true,
  splitting: true,
  minify: true,
  format: 'esm',
  target: 'es2022',
  plugins: [nameWasm],
  external: ['*.so?url', 'node:*', 'fs', 'path', 'crypto', 'ws', 'url', 'module', 'worker_threads', 'events'],
  chunkNames: 'php/[name]-[hash]',
  logLevel: 'error',
})
console.log('Live projects written into dist/live')
