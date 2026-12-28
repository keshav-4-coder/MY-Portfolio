// Runs the real PHP shop inside the page. This file plays the web server and the browser: it hands each click to PHP and shows the answer.
import { getPHPLoaderModule } from '@php-wasm/web-8-3'
import { loadPHPRuntime, PHP } from '@php-wasm/universal'

const state = document.querySelector('#state')
const frame = document.querySelector('iframe')
const back = document.querySelector('#back')
const SHOP = '/shop'
const history = []
let php, cookie = '', here = '/'

async function ask(method, path, form) {
  const [name, query = ''] = path.split('?')
  const packed = form && new Response([...form.values()].some((v) => v instanceof File) ? form : new URLSearchParams(form))
  const answer = await php.run({
    scriptPath: `${SHOP}/public/index.php`,
    relativeUri: path,
    method,
    headers: { host: 'store.example', referer: `http://store.example${here}`, cookie, ...(packed && { 'content-type': packed.headers.get('content-type') }) },
    body: packed ? new Uint8Array(await packed.arrayBuffer()) : undefined,
    $_SERVER: { SCRIPT_NAME: '/index.php', QUERY_STRING: query, DOCUMENT_ROOT: `${SHOP}/public`, PATH_INFO: name },
  })
  const set = answer.headers['set-cookie']?.findLast((c) => c.startsWith('store='))
  if (set) cookie = set.split(';')[0]
  return answer
}

/** Follows redirects, like a browser does. */
async function go(method, path, form, remember = true) {
  frame.setAttribute('aria-busy', 'true')
  const from = here
  let answer = await ask(method, path, form)
  for (let hops = 0; answer.httpStatusCode === 303 && hops < 5; hops++) {
    path = answer.headers.location[0]
    answer = await ask('GET', path)
  }
  here = path
  if (remember && from !== here) history.push(from)
  back.disabled = !history.length
  await show(answer.text, from === here ? frame.contentWindow?.scrollY : 0)
}

function show(html, scroll) {
  return new Promise((done) => {
    frame.onload = async () => {
      const page = frame.contentDocument
      page.addEventListener('click', (event) => {
        const link = event.target.closest('a[href]')
        if (!link) return
        event.preventDefault()
        const to = link.getAttribute('href')
        if (to.startsWith('#')) page.querySelector(to)?.scrollIntoView()
        else if (to.startsWith('/')) go('GET', to)
      })
      page.addEventListener('submit', (event) => {
        if (event.defaultPrevented) return
        event.preventDefault()
        const form = event.target
        const data = new FormData(form, event.submitter)
        const to = form.getAttribute('action') ?? here
        if (form.method === 'post') go('POST', to, data)
        else go('GET', `${to.split('?')[0]}?${new URLSearchParams(data)}`)
      })
      frame.contentWindow.scrollTo(0, scroll ?? 0)
      frame.removeAttribute('aria-busy')
      done()
      // Photos that sellers upload live inside PHP
      for (const img of page.querySelectorAll('img[src^="/image/"], img[src^="/receipt/"]')) {
        const { bytes, headers } = await ask('GET', img.getAttribute('src'))
        img.src = URL.createObjectURL(new Blob([bytes], { type: headers['content-type']?.[0] }))
      }
    }
    frame.srcdoc = html.replaceAll('"/assets/', '"assets/')
  })
}

/** Signs in through the shop's own form. */
async function become(email) {
  const token = async (path) => (await ask('GET', path)).text.match(/name="csrf" value="(\w+)"/)?.[1]
  const form = (fields) => Object.entries(fields).reduce((f, [k, v]) => (f.set(k, v), f), new FormData())
  cookie = ''
  history.length = 0
  if (!email) return go('GET', '/', undefined, false)
  await ask('POST', '/login', form({ csrf: await token('/login'), email, password: 'look-around' }))
  return go('GET', { 'buyer@example.com': '/', 'seller1@example.com': '/seller', 'office@example.com': '/admin' }[email], undefined, false)
}

document.querySelectorAll('[data-as]').forEach((button) => {
  button.disabled = true
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-as]').forEach((b) => b.setAttribute('aria-pressed', b === button))
    become(button.dataset.as)
  })
})
back.addEventListener('click', () => go('GET', history.pop(), undefined, false))

try {
  const [runtime, files] = await Promise.all([getPHPLoaderModule().then((module) => loadPHPRuntime(module)), fetch('app.json').then((r) => r.json())])
  php = new PHP(runtime)
  for (const [path, packed] of Object.entries(files)) {
    php.mkdir(`${SHOP}/${path}`.replace(/\/[^/]*$/, ''))
    php.writeFile(`${SHOP}/${path}`, Uint8Array.from(atob(packed), (c) => c.charCodeAt(0)))
  }
  await go('GET', '/')
  state.hidden = true
  document.querySelectorAll('[data-as]').forEach((button) => (button.disabled = false))
} catch (error) {
  console.error(error)
  state.textContent = 'This demo needs a newer browser. You can still read the code on GitHub.'
}
