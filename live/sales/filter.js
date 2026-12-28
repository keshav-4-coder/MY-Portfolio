// The full app works these out in Python when asked. This copy carries every answer with it.
const form = document.querySelector('.filters')
const keys = [...form.querySelectorAll('select')]
let answers
const old = () => { const range = document.createRange(); range.setStartAfter(form); range.setEndAfter(form.parentElement.lastChild); return range }
async function show() {
  answers ??= await (await fetch('/live/sales/answers.json')).json()
  const range = old()
  range.deleteContents()
  range.insertNode(range.createContextualFragment(answers[keys.map((k) => k.value).join('|')]))
}
form.addEventListener('change', show)
form.addEventListener('submit', (event) => { event.preventDefault(); show() })
