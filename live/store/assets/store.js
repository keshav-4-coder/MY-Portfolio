// Everything works without this file. It only saves a click here and there.
const money = (n) => 'Rs ' + n.toLocaleString('en-IN')

for (const field of document.querySelectorAll('[data-send]')) {
  field.addEventListener('change', () => field.form.requestSubmit(field.form.querySelector('[value=update]')))
}
for (const form of document.querySelectorAll('[data-ask]')) {
  form.addEventListener('submit', (event) => { if (!confirm(form.dataset.ask)) event.preventDefault() })
}
const checkout = document.querySelector('#checkout')
checkout?.addEventListener('change', () => {
  const delivery = Number(checkout.querySelector('[name=area]:checked')?.dataset.delivery ?? 0)
  document.querySelector('#delivery').textContent = money(delivery)
  document.querySelector('#total').textContent = money(Number(checkout.dataset.items) + delivery)
})
