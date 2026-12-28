import { loadPyodide } from '../python/pyodide.mjs'
import { FitAddon } from '../xterm/addon-fit.mjs'
import { Terminal } from '../xterm/xterm.mjs'

const state = document.querySelector('#state')
const box = document.querySelector('#terminal')

try {
  await document.fonts.load('16px "JetBrains Mono"')
  const term = new Terminal({ fontFamily: '"JetBrains Mono", monospace', fontSize: innerWidth < 700 ? 11 : 15, theme: { background: '#ffffff', foreground: '#13211e' }, scrollback: 0 })
  const fit = new FitAddon()
  term.loadAddon(fit)
  term.open(box)
  fit.fit()

  const python = await loadPyodide({ env: { TERM: 'xterm-256color', COLORTERM: 'truecolor' } })
  state.textContent = 'Opening the records'
  const page = { write: (text) => term.write(text), size: () => [term.cols, term.rows], type: null, resize: null }
  python.registerJsModule('page', page)
  python.unpackArchive(await (await fetch('app.zip')).arrayBuffer(), 'zip', { extractDir: '/app' })
  python.runPython('import sys; sys.path.insert(0, "/app")')

  term.onData((data) => page.type?.(data))
  addEventListener('resize', () => {
    fit.fit()
    page.resize?.()
  })
  const { main } = python.pyimport('browser')
  const running = main()
  state.hidden = true
  term.focus()
  await running
  term.reset()
  state.hidden = false
  state.innerHTML = 'You closed the app. <button type="button">Start again</button>'
  state.querySelector('button').onclick = () => location.reload()
} catch (error) {
  console.error(error)
  state.hidden = false
  state.textContent = 'This demo needs a newer browser. You can still read the code on GitHub.'
}
