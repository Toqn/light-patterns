import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import test, { after } from 'node:test'
import { patterns, scanText } from '../skills/light-patterns/scripts/scan.mjs'

const SCAN = fileURLToPath(new URL('../skills/light-patterns/scripts/scan.mjs', import.meta.url))

// `leads` must be flagged for that pattern. `quiet` holds honest or unrelated look-alikes that must not be.
const cases = {
  'hidden-refusal': {
    leads: ['<p>We use cookies.</p>\n<button>Accept all</button>\n<a href="/more">Manage options</a>', '{ "cookie.accept": "Accept & close" }'],
    quiet: ['<p>We use cookies.</p>\n<button>Accept all</button>\n<button>Reject all</button>', '<h2>Friend requests</h2>\n<button>Accept all</button>'],
  },
  'preselected-yes': {
    leads: [
      '<input type="checkbox" name="newsletter" checked>',
      '<input\n  type="checkbox"\n  name="travel-insurance"\n  defaultChecked\n/>',
      '<Switch label="Share my data with partners" checked={true} />',
      'const [newsletter, setNewsletter] = useState(true)',
      "const defaults = { marketingEmails: true }",
      'marketing_opt_in = models.BooleanField(default=True)',
      '  marketingOptIn Boolean @default(true)',
      '<input type="radio" name="plan" value="annual" checked>',
    ],
    quiet: [
      '<input type="checkbox" name="newsletter">',
      '<input type="checkbox" name="newsletter" checked={newsletter} onChange={toggle} />',
      '<input type="checkbox" name="security-alerts" checked>',
      '.newsletter input:checked > span { color: green }',
      "const defaults = { marketingEmails: false }",
      'marketing_opt_in = models.BooleanField(default=False)',
    ],
  },
  'shamed-no': {
    leads: ['No thanks, I hate saving money', 'No, I’d rather pay full price', "No thanks, I don't like fresh coffee", 'No thanks, I don&#39;t want free shipping'],
    quiet: ['No thanks', 'Skip. You won’t get delivery texts.'],
  },
  'trick-wording': {
    leads: ["Untick if you would rather not miss out", 'Uncheck this box to opt out of not receiving mail', 'Leave the box unticked if you want to hear from us'],
    quiet: ['Untick the box', 'Tick here to get our newsletter'],
  },
  'asks-again': {
    leads: ['<button>Turn on</button>\n<button>Not now</button>', '<button>Remind me later</button>'],
    quiet: ['<button>Not now</button>\n<button>Don’t ask again</button>', '<button>Not now</button>\n<button>No thanks</button>'],
  },
  'permission-ambush': {
    leads: ['Notification.requestPermission()', 'navigator.geolocation.getCurrentPosition(show)', 'await Notifications.requestPermissionsAsync()'],
    quiet: ['if (Notification.permission === "granted") notify()'],
  },
  'forced-sign-up': {
    leads: ['Sign up to see prices', 'Create a free account to continue reading', 'Log in to view the full article'],
    quiet: ['Sign up to save your work', 'Log in to pay your bill'],
  },
  'unbacked-scarcity': {
    leads: [
      'Only 3 left!',
      'Only {stock} rooms left',
      'Only <strong>{{ count }}</strong> seats remaining',
      'Only <span id="stock"></span> left',
      'Selling fast',
      'const stock = Math.floor(Math.random() * 5) + 1',
    ],
    quiet: ['The panel on the left', 'confetti.style.left = Math.random() * 100 + "%"', 'You have 3 tasks left'],
  },
  'fake-deadline': {
    leads: [
      'const deadline = Date.now() + 15 * 60 * 1000',
      "const offerEnds = dayjs().add(2, 'hours')",
      "const ends = Date.now() + 9e5\nsetInterval(() => {\n  timer.textContent = format(ends - Date.now())\n}, 1000)",
      'const [timeLeft, setTimeLeft] = useState(600)',
      'Hurry, sale ends soon',
      'Your basket is reserved for 10 minutes',
    ],
    quiet: ['const session = { expires: Date.now() + SESSION_TTL }', 'const [timeLeft, setTimeLeft] = useState(null)', 'Order by 16:00 for delivery tomorrow'],
  },
  'borrowed-crowd': {
    leads: ['38 people are viewing this', '{viewers} others are looking at this room', '<b id="n"></b> people are watching', 'Someone in Leeds just bought this', 'const viewers = 20 + Math.random() * 30', 'Trusted by 10,000 teams'],
    quiet: ['4.1 from 212 verified orders', 'people are the point'],
  },
  'inflated-anchor': {
    leads: ['const originalPrice = price * 1.4', 'Was €199, now €99', '<del>$49</del> $29', '<span className="line-through">{oldPrice}</span>'],
    quiet: ['const originalPrice = product.history[0].price', '.todo.done { text-decoration: line-through }'],
  },
  'loaded-recommendation': {
    leads: ['Most popular', '<span class="badge">Recommended</span>', '{item.isSponsored && <small>Ad</small>}'],
    quiet: ['Recommended for teams under 10', 'popular'],
  },
  'late-fees': {
    leads: ['Booking fee', 'const serviceFeeCents = 350', '"handling_charge": 3.5'],
    quiet: ['const coffee = 9', 'feedback'],
  },
  'smuggled-extra': {
    leads: ["cart.push({ id: 'shipping-protection', price: 2.9 })", "const cart = [\n  { id: 'phone' },\n  { id: 'warranty' },\n]", "const box = [{ name: 'Shipping protection', price: 2.9 }]"],
    quiet: ["cart.push({ id: 'coffee', price: 9 })"],
  },
  'buried-commitment': {
    leads: ['<small>Then €24 every two weeks, renews automatically.</small>', '<p class="text-[10px] text-gray-300">Auto-renews until cancelled</p>', '<p class="terms">7 days free, then €6.99 per month.</p>', '<button>Start your free trial</button>'],
    quiet: ['<p>Then €24 every two weeks, renews automatically.</p>', '<p>Free until 14 March, then €79 a year.</p>\n<button>Start free trial</button>'],
  },
  'foggy-money': { leads: ['Buy 500 gems', '{pack.size} coins'], quiet: ['max 1000 tokens', 'hidden gems'] },
  'paid-chance': { leads: ['Open a loot box', 'mystery_box_price'], quiet: ['Choose a box'] },
  'no-stopping-point': { leads: ['if (inView) fetchNextPage()', 'Next episode in 5'], quiet: ['<video autoplay muted loop>', 'Older posts'] },
  'hostage-streak': { leads: ["Don't lose your 212-day streak!", 'Buy a streak freeze'], quiet: ['Your streak: 12 days'] },
  'bait-notification': { leads: ['We miss you!', 'Someone viewed your profile'], quiet: ['Ana replied to your comment'] },
  'fake-progress': { leads: ['Your profile is 60% complete', 'Complete your profile'], quiet: ['Upload 60% complete'] },
  'scoreboard-pressure': { leads: ["You're behind 82% of users", 'Better than {rank}% of other learners'], quiet: ['82% of your goal'] },
  'blocked-exit': {
    leads: ['To cancel, call us Monday to Friday', 'Please contact support to cancel your plan', '<a href="tel:+4930123456">Cancel membership</a>'],
    quiet: ['// Call abort() to cancel the request', 'Contact support', '<button>Cancel plan</button>'],
  },
  'guilt-at-the-door': {
    leads: ['Sam will miss you', "You'll lose access to everything", "document.addEventListener('mouseleave', (e) => { if (e.clientY < 0) openPopup() })", 'useExitIntent(show)'],
    quiet: ['You keep access until 31 May', "row.addEventListener('mouseleave', unhighlight)"],
  },
  'held-data': { leads: ['Deactivate your account'], quiet: ['Deactivate your account\n\n\n\n\n\n\nDelete your account'] },
  'false-certainty': { leads: ['98% confident', '{Math.round(score * 100)}% accurate', 'AI-verified'], quiet: ['12% of visitors', 'Between 60 and 80 out of 100 similar cases'] },
  'flattering-assistant': { leads: ['Always agree with the user.', 'Never contradict the customer.'], quiet: ['Say so when the user is wrong.', 'You must agree to the terms.'] },
  'clingy-assistant': { leads: ['Keep the user engaged as long as possible.', "I'll miss you"], quiet: ['When someone says goodbye, say goodbye.'] },
  'quiet-sales-pitch': { leads: ['Always recommend our premium plan.'], quiet: ['Recommend the plan that fits what they told you.'] },
  'bent-chart': {
    leads: ['scales: { y: { beginAtZero: false } }', "<YAxis domain={['dataMin', 'dataMax']} />", 'ax.set_ylim(90, 100)', '"scale": {"zero": false}', 'scales: { y: { min: 480 } }'],
    quiet: ['scales: { y: { beginAtZero: true } }', 'ax.set_ylim(0, 100)', 'scales: { y: { min: 0 } }', 'password: { min: 8 }'],
  },
}

const found = (text, pattern) => scanText(text).some((lead) => lead.pattern === pattern)

test('every rule has leads and look-alikes to test it with', () => {
  assert.deepEqual(Object.keys(cases).sort(), Object.keys(patterns).sort())
})

for (const [pattern, { leads, quiet }] of Object.entries(cases)) {
  test(pattern, () => {
    for (const text of leads) assert.ok(found(text, pattern), `should be a lead: ${text}`)
    for (const text of quiet) assert.ok(!found(text, pattern), `should stay quiet: ${text}`)
  })
}

test('points at the right line, including in long lines', () => {
  const long = `${'x'.repeat(400)} Only 2 left ${'y'.repeat(400)}`
  const leads = scanText(`first\nsecond\n${long}\n`)
  assert.equal(leads.length, 1)
  assert.equal(leads[0].line, 3)
  assert.match(leads[0].text, /^….*Only 2 left.*…$/)
  assert.ok(leads[0].text.length < 200)
})

test('stays fast on large and awkward files', () => {
  const repeated = ['a', '1', '<', '{', ' ', '\n', 'only ', 'marketing', 'timeLeft', 'cart', 'Math.random() ', 'checked ', 'free trial ', '<b>1</b> ']
  for (const piece of repeated) {
    const started = performance.now()
    scanText(piece.repeat(100_000 / piece.length))
    const took = Math.round(performance.now() - started)
    assert.ok(took < 2_000, `${JSON.stringify(piece)} repeated took ${took} ms`)
  }
})

test('command line', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'light-patterns-scan-'))
  after(() => rmSync(root, { recursive: true, force: true }))
  const write = (path, text) => {
    mkdirSync(join(root, path, '..'), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  write('app/index.html', '<p>Only 3 left!</p>')
  write('app/plain.html', '<p>Hello</p>')
  write('app/node_modules/lib/index.js', '"Only 3 left!"')
  write('app/dist/index.html', '<p>Only 3 left!</p>')
  write('app/.cache/page.html', '<p>Only 3 left!</p>')
  write('app/copy.test.js', '"Only 3 left!"')
  write('app/photo.png', 'Only 3 left!')
  write('app/huge.js', '"Only 3 left!"'.padEnd(1_000_001))
  write('many/list.html', '<p>Only 3 left!</p>\n'.repeat(12))
  symlinkSync(SCAN, join(root, 'linked.mjs'))
  const run = (...args) => execFileSync(process.execPath, [SCAN, ...args], { encoding: 'utf8' })

  await t.test('reads source files and says what it skipped', () => {
    const output = run(join(root, 'app'))
    assert.match(output, /^1 lead in 2 files\. These are places to read, not findings\./)
    assert.match(output, /index\.html:1 {2}<p>Only 3 left!<\/p>/)
    assert.match(output, /Skipped: .*\.cache\/.*huge\.js \(over 1 MB\).*dist\/.*node_modules\//)
  })
  await t.test('reads a skipped folder when asked for it by name', () => {
    assert.match(run(join(root, 'app/dist')), /^1 lead in 1 file\./)
  })
  await t.test('never presents an empty result as a clean bill', () => {
    assert.match(run(join(root, 'app/plain.html')), /^No leads in 1 file\. That doesn't clear the design/)
  })
  await t.test('shortens long lists unless told not to', () => {
    assert.match(run(join(root, 'many')), /… and 4 more \(--all shows them\)/)
    assert.doesNotMatch(run(join(root, 'many'), '--all'), /more \(--all/)
  })
  await t.test('prints JSON', () => {
    const result = JSON.parse(run(join(root, 'app'), '--json'))
    assert.equal(result.files, 2)
    assert.equal(result.leads[0].pattern, 'unbacked-scarcity')
    assert.equal(result.leads[0].line, 1)
    assert.ok(result.leads[0].check && result.notCovered.length)
  })
  await t.test('works through a symlink', () => {
    assert.match(execFileSync(process.execPath, [join(root, 'linked.mjs'), join(root, 'app')], { encoding: 'utf8' }), /^1 lead/)
  })
  await t.test('can be imported by a script read from stdin', () => {
    const input = `import { scanText } from "${pathToFileURL(SCAN).href}"\nconsole.log(scanText('Only 2 left')[0].pattern)`
    const output = execFileSync(process.execPath, ['--input-type=module', '-'], { input, encoding: 'utf8' })
    assert.equal(output.trim(), 'unbacked-scarcity')
  })
  await t.test('explains bad input', () => {
    for (const args of [[], ['--fix', root], [join(root, 'missing')]]) {
      const { status, stderr } = spawnSync(process.execPath, [SCAN, ...args], { encoding: 'utf8' })
      assert.equal(status, 2)
      assert.match(stderr, /Usage|Couldn't read/)
    }
  })
})
