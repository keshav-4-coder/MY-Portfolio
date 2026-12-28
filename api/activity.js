// Draws the last year of GitHub activity as an animated picture, for the GitHub profile.
// It reads the public contributions page, so there is no token and nothing to update by hand.
const USER = 'keshav-4-coder'
const SHADES = ['#1c1c1c', '#4d4d4d', '#858585', '#c4c4c4', '#ffffff']

export function read(html) {
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>(\d+|No) contribution/g)].map(([, id, n]) => [id, n === 'No' ? 0 : Number(n)]))
  return [...html.matchAll(/<td[^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*>/g)]
    .map(([tag, date]) => ({ date, level: Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0), count: tips[tag.match(/id="([^"]+)"/)?.[1]] ?? 0 }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function draw(days) {
  const step = 15.4
  const first = new Date(days[0].date).getUTCDay()
  const squares = days.map((day, i) => {
    const week = Math.floor((i + first) / 7)
    const row = (i + first) % 7
    return `<rect x="${(28 + week * step).toFixed(1)}" y="${70 + row * step}" width="11.6" height="11.6" rx="2.5" fill="${SHADES[day.level]}"/>`
  }).join('')
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const active = days.filter((day) => day.count).length
  const words = `${total} contributions on ${active} ${active === 1 ? 'day' : 'days'} in the last year`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 206" role="img" aria-label="${words}">
<style>
text{font:400 17px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#fff}
.beam{animation:pass 7s cubic-bezier(.45,0,.55,1) infinite alternate}
@keyframes pass{from{transform:translateX(-120px)}to{transform:translateX(900px)}}
@media (prefers-reduced-motion:reduce){.beam{animation:none;transform:translateX(620px)}}
</style>
<defs>
<linearGradient id="b"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="e" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".7"/><stop offset=".4" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>
<mask id="m"><rect class="beam" y="0" width="120" height="206" fill="url(#b)"/></mask>
<clipPath id="c"><rect width="880" height="206" rx="22"/></clipPath>
</defs>
<g clip-path="url(#c)"><rect width="880" height="206" fill="#000"/>
<text x="28" y="43">${words}</text>
<g>${squares}</g>
<g mask="url(#m)" stroke="#fff" stroke-width="1.4">${squares.replaceAll(/fill="#1c1c1c"/g, 'fill="#3a3a3a"')}</g></g>
<rect x=".75" y=".75" width="878.5" height="204.5" rx="21.5" fill="none" stroke="url(#e)" stroke-width="1.5"/>
</svg>`
}

export async function GET() {
  const headers = { 'content-type': 'image/svg+xml; charset=utf-8' }
  try {
    const answer = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'user-agent': 'keshav-portfolio' } })
    const days = read(await answer.text())
    if (days.length < 300) throw new Error('GitHub changed its page')
    return new Response(draw(days), { headers: { ...headers, 'cache-control': 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=604800' } })
  } catch (error) {
    console.error(error)
    return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 1"/>', { headers: { ...headers, 'cache-control': 'public, max-age=300' } })
  }
}
