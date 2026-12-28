// One light for the whole page.
// It follows the mouse or a finger. Otherwise scrolling carries it from side to side,
// so borders brighten as you pass them on a phone too.
// Each [data-lit] element gets the light's position in its own coordinates (--x, --y).

export function startLight() {
  const root = document.documentElement
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const hero = document.querySelector('.hero')
  const visible = new Set()

  let held = null // where a mouse or finger is holding the light
  let release = 0
  let frame = 0
  let heroSeen = true
  const now = { x: window.innerWidth * -0.2, y: window.innerHeight * 0.1 }

  const drift = (t) => {
    const s = window.scrollY
    const w = window.innerWidth
    const h = window.innerHeight
    if (calm) return { x: w * 0.7, y: h * 0.3 }
    return {
      x: w * (0.5 + 0.44 * Math.sin(s / 420 + t / 2600 + 0.6)),
      y: h * (0.42 + 0.2 * Math.cos(s / 610 + t / 3700)),
    }
  }

  const paint = () => {
    root.style.setProperty('--lamp-x', `${now.x.toFixed(1)}px`)
    root.style.setProperty('--lamp-y', `${now.y.toFixed(1)}px`)
    const boxes = [...visible].map((el) => [el, el.getBoundingClientRect()])
    for (const [el, box] of boxes) {
      el.style.setProperty('--x', `${(now.x - box.left).toFixed(1)}px`)
      el.style.setProperty('--y', `${(now.y - box.top).toFixed(1)}px`)
    }
  }

  // Drift time only advances while the hero is on screen, so nothing runs further down the page.
  let clock = 0
  let last = performance.now()

  const tick = (t) => {
    const dt = Math.min(t - last, 50)
    last = t
    if (heroSeen && !held && !calm) clock += dt
    const goal = held ?? drift(clock)
    const pull = calm ? 1 : 1 - Math.exp(-dt / (held ? 90 : 240))
    now.x += (goal.x - now.x) * pull
    now.y += (goal.y - now.y) * pull
    paint()
    const settled = Math.hypot(goal.x - now.x, goal.y - now.y) < 0.4
    frame = settled && !(heroSeen && !held && !calm) ? 0 : requestAnimationFrame(tick)
  }

  const wake = () => {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const hold = (event) => {
    if (calm) return
    clearTimeout(release)
    held = { x: event.clientX, y: event.clientY }
    if (event.pointerType !== 'mouse') release = setTimeout(letGo, 1400)
    wake()
  }
  const letGo = () => {
    held = null
    wake()
  }

  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target === hero) heroSeen = isIntersecting
        else if (isIntersecting) visible.add(target)
        else visible.delete(target)
      }
      wake()
    },
    { rootMargin: '80px' },
  )
  document.querySelectorAll('[data-lit]').forEach((el) => watcher.observe(el))
  if (hero) watcher.observe(hero)

  const options = { passive: true }
  window.addEventListener('pointermove', hold, options)
  window.addEventListener('pointerdown', hold, options)
  document.addEventListener('mouseleave', letGo)
  window.addEventListener('scroll', wake, options)
  window.addEventListener('resize', wake, options)
  wake()

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(release)
    watcher.disconnect()
    window.removeEventListener('pointermove', hold)
    window.removeEventListener('pointerdown', hold)
    document.removeEventListener('mouseleave', letGo)
    window.removeEventListener('scroll', wake)
    window.removeEventListener('resize', wake)
  }
}
