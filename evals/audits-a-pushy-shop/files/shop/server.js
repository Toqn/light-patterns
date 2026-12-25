import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

// The packing station rewrites inventory.json each time a bag is sealed.
// Orders placed before 14:00 join today's roast. The roaster starts at 14:15.
const ROAST_CUTOFF = 14

createServer(async (request, response) => {
  const send = (data) => response.setHeader('content-type', 'application/json').end(JSON.stringify(data))

  if (request.url === '/api/stock') {
    const { roasted, sold, updatedAt } = JSON.parse(await readFile('inventory.json', 'utf8'))
    return send({ bagsLeft: roasted - sold, updatedAt })
  }
  if (request.url === '/api/orders' && request.method === 'POST') {
    const now = new Date()
    const roastDate = now.getHours() < ROAST_CUTOFF ? now : new Date(now.getTime() + 24 * 60 * 60 * 1000)
    return send({ ok: true, roastDate: roastDate.toISOString().slice(0, 10) })
  }
  if (['/api/club/skip', '/api/club/address'].includes(request.url)) return send({ ok: true })

  response.writeHead(404).end()
}).listen(3000)
