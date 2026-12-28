// Draws a line of monthly sales, then the forecast as a dashed line with its range.
const NS = 'http://www.w3.org/2000/svg'
const node = (name, attributes, parent, text) => {
  const element = document.createElementNS(NS, name)
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
  if (text !== undefined) element.textContent = text
  parent?.append(element)
  return element
}
const money = (value) => `$${Math.round(value).toLocaleString('en-US')}`
const short = (value) => (value >= 1e6 ? `$${value / 1e6}M` : value >= 1e3 ? `$${value / 1e3}K` : `$${value}`)
const month = (key, style = 'long') =>
  new Date(`${key}-01T00:00`).toLocaleDateString('en-GB', { month: style, year: 'numeric' })

function step(max, count) {
  const rough = max / count
  const power = 10 ** Math.floor(Math.log10(rough))
  return [1, 2, 2.5, 5, 10].find((n) => n * power >= rough) * power
}

function draw(box, panel) {
  const big = box.classList.contains('big')
  const width = Math.max(280, box.clientWidth)
  const height = big ? Math.min(420, Math.max(260, width * 0.42)) : 210
  const pad = { top: 26, right: big ? 92 : 14, bottom: 30, left: 54 }
  if (width < 560) pad.right = 14

  const points = [
    ...panel.history.map(([key, value]) => ({ key, value })),
    ...panel.forecast.map(([key, value, low, high]) => ({ key, value, low, high })),
  ]
  const top = Math.max(...points.map((p) => p.high ?? p.value))
  const gap = step(top, big ? 4 : 3)
  const max = Math.ceil(top / gap) * gap
  const x = (i) => pad.left + (i / (points.length - 1)) * (width - pad.left - pad.right)
  const y = (v) => height - pad.bottom - (v / max) * (height - pad.top - pad.bottom)
  const line = (list) => list.map(([i, v], n) => `${n ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')

  const svg = node('svg', { viewBox: `0 0 ${width} ${height}`, width, height, role: 'img' })
  svg.setAttribute('aria-label', `${panel.name === 'All' ? 'All sales' : panel.name} by month, with a three-month forecast`)
  for (let v = 0; v <= max + 1; v += gap) {
    node('line', { x1: pad.left, x2: width - pad.right, y1: y(v), y2: y(v), class: v ? 'grid' : 'axis' }, svg)
    node('text', { x: pad.left - 8, y: y(v) + 4, 'text-anchor': 'end' }, svg, short(v))
  }
  points.forEach(({ key }, i) => {
    if (!key.endsWith('-01')) return
    // The last year sits at the edge, so it is written leftwards or it would be cut off
    const tight = x(i) > width - 40
    node('text', { x: tight ? width - 2 : x(i), y: height - 8, 'text-anchor': tight ? 'end' : 'start' }, svg, key.slice(0, 4))
  })

  const start = panel.history.length - 1
  const last = points[start].value
  const ahead = panel.forecast.map((_, n) => start + 1 + n)
  const upper = [[start, last], ...ahead.map((i) => [i, points[i].high])]
  const lower = [[start, last], ...ahead.map((i) => [i, points[i].low])].reverse()
  node('path', { d: `${line(upper)}L${line(lower).slice(1)}Z`, class: 'range' }, svg)
  node('path', { d: line(points.slice(0, start + 1).map((p, i) => [i, p.value])), class: 'line' }, svg)
  node('path', { d: line([[start, last], ...ahead.map((i) => [i, points[i].value])]), class: 'line next' }, svg)
  const end = points.length - 1
  node('circle', { cx: x(end), cy: y(points[end].value), r: 4.5, class: 'dot' }, svg)
  if (big && width >= 560) node('text', { x: x(end) + 12, y: y(points[end].value) + 5, class: 'label' }, svg, 'Forecast')

  const cross = node('line', { y1: pad.top - 8, y2: height - pad.bottom, class: 'cross', visibility: 'hidden' }, svg)
  const spot = node('circle', { r: 5, class: 'dot', visibility: 'hidden' }, svg)
  const tip = document.createElement('p')
  tip.className = 'tip'
  tip.hidden = true

  let shown = end
  const pick = (i) => {
    shown = Math.max(0, Math.min(end, i))
    const p = points[shown]
    for (const [name, value] of [['x1', x(shown)], ['x2', x(shown)]]) cross.setAttribute(name, value)
    spot.setAttribute('cx', x(shown))
    spot.setAttribute('cy', y(p.value))
    cross.setAttribute('visibility', 'visible')
    spot.setAttribute('visibility', 'visible')
    const strong = document.createElement('strong')
    strong.textContent = money(p.value)
    tip.replaceChildren(strong, ` ${month(p.key)}`)
    if (p.low !== undefined) tip.append(`, forecast. Likely ${money(p.low)} to ${money(p.high)}`)
    tip.hidden = false
    tip.style.left = `${Math.max(0, Math.min(width - tip.offsetWidth, x(shown) - tip.offsetWidth / 2))}px`
  }
  const hide = () => {
    tip.hidden = true
    cross.setAttribute('visibility', 'hidden')
    spot.setAttribute('visibility', 'hidden')
  }
  const at = (event) => {
    const left = svg.getBoundingClientRect().left
    pick(Math.round(((event.clientX - left - pad.left) / (width - pad.left - pad.right)) * end))
  }
  svg.addEventListener('pointermove', at)
  svg.addEventListener('pointerdown', at)
  svg.addEventListener('pointerleave', (event) => event.pointerType === 'mouse' && hide())
  svg.setAttribute('tabindex', '0')
  svg.addEventListener('focus', () => svg.matches(':focus-visible') && pick(shown))
  svg.addEventListener('blur', hide)
  svg.addEventListener('keydown', (event) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!move) return
    event.preventDefault()
    pick(shown + move)
  })

  const details = document.createElement('details')
  details.innerHTML = '<summary>See the numbers</summary><div class="scroll"><table><thead><tr><th scope="col">Month</th><th scope="col">Sales</th></tr></thead><tbody></tbody></table></div>'
  const body = details.querySelector('tbody')
  for (const p of [...points].reverse()) {
    const row = body.insertRow()
    row.insertCell().textContent = month(p.key) + (p.low === undefined ? '' : ' (forecast)')
    row.insertCell().textContent = money(p.value)
  }
  details.open = box.querySelector('details')?.open ?? false
  box.replaceChildren(svg, tip, details)
}

const boxes = [...document.querySelectorAll('[data-chart]')].map((box) => [
  box,
  JSON.parse(document.getElementById(box.dataset.chart).textContent)[box.dataset.index],
])
const widths = new Map()
const watch = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (widths.get(target) === target.clientWidth) continue
    widths.set(target, target.clientWidth)
    draw(target, boxes.find(([box]) => box === target)[1])
  }
})
boxes.forEach(([box]) => watch.observe(box))
