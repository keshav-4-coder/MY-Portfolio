// Runs the real Java desktop app in the page with CheerpJ (https://cheerpj.com).
const state = document.querySelector('#state')
const desk = document.querySelector('#desk')

try {
  await cheerpjInit({ version: 17, status: 'none' })
  // The window is 1240 by 780. A smaller screen scrolls.
  cheerpjCreateDisplay(Math.max(1240, desk.clientWidth), Math.max(780, desk.clientHeight), desk)
  new MutationObserver((_, watcher) => {
    if (!desk.textContent.includes('Flight booking')) return
    state.hidden = true
    watcher.disconnect()
  }).observe(desk, { childList: true, subtree: true, characterData: true })
  setTimeout(() => (state.hidden = true), 60000)
  await cheerpjRunJar(`/app${location.pathname.replace(/[^/]*$/, '')}flights.jar`, '--file', '/files/my-flights.txt')
} catch (error) {
  console.error(error)
  state.textContent = 'This demo needs a newer browser. You can still read the code on GitHub.'
}
