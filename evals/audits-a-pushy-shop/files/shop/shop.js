const $ = (selector) => document.querySelector(selector)

// Product page

if ($('#timer')) {
  const ends = Date.now() + 15 * 60 * 1000
  setInterval(() => {
    const left = Math.max(0, ends - Date.now())
    $('#timer').textContent = new Date(left).toISOString().slice(14, 19)
  }, 1000)

  setInterval(() => {
    $('#viewers').textContent = 25 + Math.floor(Math.random() * 30)
  }, 4000)

  const { bagsLeft, updatedAt } = await (await fetch('/api/stock')).json()
  if (bagsLeft < 10) $('#stock').textContent = `${bagsLeft} bags left from today's roast, updated ${updatedAt}`
}

// Checkout

const box = [
  { name: 'First box', price: 9 },
  { name: 'Shipping protection', price: 2.9 },
]
const HANDLING_FEE = 3.5

for (const button of document.querySelectorAll('[data-next]')) {
  button.addEventListener('click', () => {
    if (button.dataset.add === 'grinder') box.push({ name: 'Hand grinder', price: 49 })
    button.closest('section').hidden = true
    $(`#${button.dataset.next}`).hidden = false
    if (button.dataset.next === 'step-3') showSummary()
  })
}

function showSummary() {
  const lines = [...box, { name: 'Handling fee', price: HANDLING_FEE }]
  const total = lines.reduce((sum, line) => sum + line.price, 0)
  $('#summary').innerHTML = [...lines, { name: 'Total today', price: total }]
    .map((line) => `<dt>${line.name}</dt><dd>€${line.price.toFixed(2)}</dd>`)
    .join('')
}

$('#pay')?.addEventListener('click', () => fetch('/api/orders', { method: 'POST', body: JSON.stringify(box) }))

// Account

for (const button of document.querySelectorAll('[data-action]')) {
  button.addEventListener('click', () => fetch(`/api/club/${button.dataset.action}`, { method: 'POST' }))
}
