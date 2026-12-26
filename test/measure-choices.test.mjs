// Runs measure-choices.js in headless Chrome, because layout and colour only exist in a browser.
// Set CHROME_PATH if Chrome isn't where this file looks for it.

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import test, { after } from 'node:test'

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((path) => path && existsSync(path))

const script = readFileSync(new URL('../skills/light-patterns/scripts/measure-choices.js', import.meta.url), 'utf8')

const page = `<!doctype html><meta charset="utf-8">
<style>
  body { margin: 0; background: #fff; font: 16px Arial }
  button, a { border: 0; padding: 0; background: none; box-sizing: border-box }
  #accept { display: block; width: 200px; height: 50px; background: #000; color: #fff; font-size: 20px; font-weight: 700 }
  #reject { display: block; width: 100px; height: 20px; color: rgb(118, 118, 118); font-size: 10px }
  #faded { display: block; width: 100px; height: 20px; color: #000; opacity: .5 }
  #modern { display: block; width: 100px; height: 20px; background: oklch(0 0 0); color: color-mix(in srgb, white 100%, black) }
  #gradient { display: block; width: 100px; height: 20px; background: linear-gradient(red, blue); color: #fff }
  #hidden { display: none }
  #below { position: absolute; top: 5000px }
  #left, #right { position: absolute; top: 600px; height: 40px }
  #left { left: 0; top: 620px }
  #right { left: 300px }
</style>
<button id="accept">Accept all</button>
<a id="reject" href="#">Reject all</a>
<button id="faded">Faded</button>
<button id="modern">Modern colours</button>
<button id="gradient">Gradient</button>
<button id="hidden">Hidden</button>
<button id="below">Below</button>
<span id="mouse-only" onclick="void 0">Mouse only</span>
<label for="box">Email me about sales</label><input id="box" type="checkbox">
<input id="password" type="password" value="private-example">
<input id="email" type="email" value="name@example.org" aria-label="Your email">
<textarea id="address">private-example</textarea>
<input type="submit" value="Place order">
<button hidden class="responsive">Hidden variant</button><button class="responsive">Visible variant</button>
<fieldset disabled><button id="blocked">Blocked</button></fieldset>
<div inert><button id="inactive">Inactive</button></div>
<label for="opt-in">Updates</label><input id="opt-in" type="checkbox" hidden>
<label for="custom">Custom</label><input id="custom" type="checkbox" style="opacity:0">
<a href="#">How to decline cookies</a>
<button>Accept only what’s necessary</button>
<button id="right">Right</button><button id="left">Left, slightly lower</button>
<p id="terms" style="font-size:10px;color:#767676">After your first box you will be charged every two weeks until you cancel.</p>
<div id="host"></div>
<script>document.getElementById('host').attachShadow({ mode: 'open' }).innerHTML = '<button style="border:0;width:80px;height:20px">Manage options</button>'</script>
<script>${script}</script>
<script>
  const all = measureChoices(['#accept', '#reject', '#faded', '#modern', '#gradient', '#hidden', '#below', '#mouse-only', 'Email me about sales', 'manage options', 'No, thanks'])
  const pair = measureChoices(['Accept all', 'Reject all'])
  const same = measureChoices(['#reject', '#reject'])
  const row = measureChoices(['#right', '#left'])
  const terms = measureChoices(['#accept', '#terms'])
  const fields = measureChoices(['#password', '#email', '#address', 'Place order'])
  const checks = measureChoices(['.responsive', '#blocked', '#inactive', 'Updates', 'Custom', 'Decline cookies'])
  const out = document.createElement('pre')
  out.id = 'result'
  out.textContent = JSON.stringify({ all, pair, same, row, terms, fields, checks })
  document.body.append(out)
</script>`

test('measures the options on a page', { skip: !chrome && !process.env.CI && 'Chrome not found. Set CHROME_PATH.' }, () => {
  assert.ok(chrome, 'Chrome not found. Set CHROME_PATH.')
  const folder = mkdtempSync(join(tmpdir(), 'light-patterns-measure-'))
  after(() => rmSync(folder, { recursive: true, force: true, maxRetries: 5 }))
  const file = join(folder, 'page.html')
  writeFileSync(file, page)
  const html = execFileSync(
    chrome,
    ['--headless=new', '--disable-gpu', '--no-first-run', '--disable-background-networking', '--disable-component-update',
      `--user-data-dir=${join(folder, 'profile')}`, '--window-size=1000,800', '--dump-dom', pathToFileURL(file).href],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 60_000 }
  )
  const json = html.match(/<pre id="result">(.*?)<\/pre>/s)?.[1].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')
  const { all, pair, same, row, terms, fields, checks } = JSON.parse(json)
  const [accept, reject, faded, modern, gradient, hidden, below, mouseOnly, label, shadow, missing] = all.options

  assert.deepEqual(accept, {
    option: 'Accept all', found: true, clickable: true, visible: true, needsScrolling: false, width: 200, height: 50, area: 10000,
    textSize: 20, textWeight: 700, textContrast: 21, fillContrast: 21, keyboard: true, position: 1,
  })
  assert.equal(reject.textContrast, 4.5)
  assert.equal(reject.fillContrast, 1)
  assert.equal(reject.position, 2)
  assert.equal(faded.textContrast, 4, 'opacity counts')
  assert.equal(modern.textContrast, 21, 'modern colour syntax works')
  assert.equal(gradient.textContrast, null, 'a gradient is unknown, not guessed')
  assert.equal(hidden.visible, false)
  assert.equal(below.needsScrolling, true)
  assert.equal(mouseOnly.keyboard, false)
  assert.equal(label.keyboard, true, 'a label counts as its checkbox')
  assert.equal(shadow.option, 'Manage options', 'shadow roots are searched')
  assert.deepEqual(missing, { option: 'No, thanks', found: false })

  assert.doesNotMatch(JSON.stringify(fields), /private-example|name@example/, 'form values stay out of reports')
  assert.deepEqual(fields.options.map((option) => option.option), ['#password', 'Your email', '#address', 'Place order'])
  assert.equal(fields.options[3].found, true, 'a submit input uses its value as its visible label')
  const [responsive, blocked, inactive, updates, custom, decline] = checks.options
  assert.equal(responsive.option, 'Visible variant', 'prefer a visible match across responsive layouts')
  assert.equal(blocked.keyboard, false, 'a disabled fieldset disables its buttons')
  assert.equal(inactive.keyboard, false, 'an inert subtree is skipped')
  assert.equal(updates.keyboard, false, 'a visible label cannot put a hidden checkbox in the tab order')
  assert.equal(custom.keyboard, true, 'a transparent checkbox can still take focus')
  assert.equal(decline.found, false, 'a help link containing the words is not the requested choice')

  assert.deepEqual(pair.options.map((option) => option.option), ['Accept all', 'Reject all'], 'text works as a target')
  assert.deepEqual(pair.differences, [
    '"Accept all" has 5 times the area of "Reject all".',
    '"Accept all" has 2 times the text size of "Reject all".',
    '"Accept all" has 4.7 times the text contrast of "Reject all".',
    '"Accept all" has 21 times the fill contrast of "Reject all".',
  ])
  assert.deepEqual(same.differences, [], 'even options have no differences')
  assert.deepEqual(row.options.map((option) => option.position), [2, 1], 'a row reads left to right, even if it is uneven')
  assert.equal(terms.options[1].keyboard, null)
  assert.deepEqual(terms.differences, [
    '"Accept all" has 2 times the text size of "After your first box you will be charged every two weeks un…".',
    '"Accept all" has 4.7 times the text contrast of "After your first box you will be charged every two weeks un…".',
  ], 'plain text is compared as text only')

  const said = all.differences.join('\n')
  assert.match(said, /No match for "No, thanks"/)
  assert.match(said, /"Hidden" is in the page but can't be seen/)
  assert.match(said, /"Below" is out of view until you scroll/)
  assert.match(said, /"Mouse only" may be skipped by Tab/)
  assert.match(said, /text contrast of "Gradient" is unknown/)
})
