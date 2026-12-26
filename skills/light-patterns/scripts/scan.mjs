#!/usr/bin/env node
// Lists places in a codebase that are worth reading during a light patterns audit.
//
//   node scan.mjs <file or folder>... [--all] [--json]
//
// Every line it prints is a lead, not a finding. It matches text, so it can't tell a real
// stock count from an invented one. It reads English copy only, and it changes nothing.
// Needs Node 18 or later.

import { readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const EXTENSIONS = new Set(
  ('.html .htm .js .jsx .mjs .cjs .ts .tsx .vue .svelte .astro .mdx .css .scss .json .yml .yaml .xml .strings .arb .po ' +
    '.liquid .erb .ejs .hbs .njk .pug .php .twig .py .rb .go .java .kt .swift .dart .cs .r .sql .prisma .txt .prompt').split(' ')
)
const SKIPPED_FOLDERS = new Set(
  'node_modules bower_components vendor dist build out coverage target Pods venv __pycache__ __tests__'.split(' ')
)
const SKIPPED_FILES = /\.min\.|[._-](test|spec)\.|^test_|^(package-lock|pnpm-lock|npm-shrinkwrap)\./
const MAX_BYTES = 1_000_000
const SHOWN_PER_PATTERN = 8
const REACH = 2000 // Characters of context either side, so one enormous line can't slow the scan down.

// Lets a rule read like the copy it looks for. A space matches any whitespace, including a
// line break. ' matches every way an apostrophe gets written.
const APOSTROPHE = String.raw`(?:['’]|&#39;|&apos;|&rsquo;|\\')`
const copy = (strings, ...values) =>
  new RegExp(
    String.raw(strings, ...values)
      .replaceAll(' ?', String.raw`\s*`)
      .replaceAll(' ', String.raw`\s+`)
      .replaceAll("'", APOSTROPHE),
    'gi'
  )

// A number, or the placeholder that will become one: 3, {stock}, ${n}, {{ count }}, %d, <b>3</b>, <b id="n"></b>
const NUMBER = String.raw`(?:(?:<[^>]{1,80}>\s*)?(?:\d[\d.,]{0,12}|\$?\{{1,2}[^{}]{1,60}\}{1,2}|%[\d$]{0,4}[ds@])(?:\s*<\/[^>]{1,20}>)?|<[^>]{1,80}><\/[^>]{1,20}>)`
const REACH_US = String.raw`\b(?:call|phone|ring|email|contact|write to|chat with) (?:us|our|support|customer|member services|<a\b|\+?\(?\d)`
const MONEY = /[$€£]|price|amount|cost/i
const RANDOM = /Math\.random\(|random\.(?:randint|randrange|choice|uniform)\(|\bfaker\./g
const EXTRA = /newsletter|marketing|promot|offers|partners?\b|third[ -]?part|insurance|warranty|protection|donat|share (?:my|your|usage)|data[ -]?sharing|personali[sz]ed|annual|yearly|add-?on/i

// pattern: a heading in references/patterns.md
// check:   the question that settles whether a lead is a problem
// rules:   `find` is the lead. Every `near` must also match, and `unless` must not,
//          within `span` lines either side (3 by default).
export const patterns = {
  'hidden-refusal': {
    check: 'Is there a "Reject" on the same screen, as easy to reach as "Accept"?',
    rules: [
      {
        find: copy`\b(?:accept|allow) all\b|\baccept (?:cookies|(?:&|&amp;|and) (?:close|continue))`,
        near: [/cookie|consent|tracking|privacy/i],
        unless: /reject|decline|refuse|deny|(?:necessary|essential|required)[ -]only|only (?:the )?(?:necessary|essential|required)/i,
        span: 25,
      },
    ],
  },
  'preselected-yes': {
    check: 'Is it on before the person has chosen it, and does it cost them money or data?',
    rules: [
      {
        find: /(?<![.\w-])(?:default)?checked\s*(?:=\s*(?:\{\s*true\s*\}|"(?:checked|true)?"|'(?:checked|true)?')|:\s*true)/gi,
        near: [EXTRA],
      },
      {
        find: /(?<![.:\w-])(?:default)?checked(?=\s*\/?>|\s+[\w:@-]+\s*=|\s*$)/gim,
        near: [/<input|checkbox|switch|toggle|radio/i, EXTRA],
      },
      {
        find: /\b\w{0,40}(?:marketing|newsletter|promo(?:tions?|_?emails?)|insurance|warranty|protection|donation|share_?(?:data|usage)|data_?sharing|partner_?offers|third_?party)\w{0,40}["']?\]?(?:\s*[:=]\s*(?:useState\(\s*)?|[^\n]{0,80}\bdefault\s*[=:(]?\s*)true\b/gi,
      },
    ],
  },
  'shamed-no': {
    check: 'Does the "no" label say what happens, or judge the person for choosing it?',
    rules: [
      {
        find: copy`\bno(?:,? thanks?)?(?: you)?[,.!]? i(?:'d rather| would rather|'ll pay| will pay| (?:don't|do not) (?:want|like|need|care)| hate| prefer| like| enjoy| love)\b`,
      },
      { find: copy`\bi(?:'ll| will) pay full price|\bi (?:hate|don't (?:like|want|need)) (?:to save|saving|savings|money|discounts|deals|free)` },
    ],
  },
  'trick-wording': {
    check: 'Can someone skim it and still know which answer means yes?',
    rules: [
      { find: copy`\bun-?(?:tick|check|select)\b[^\n]{0,40}\b(?:if|unless|to) (?:you|not|stop|avoid|opt)\b` },
      { find: copy`\bleave (?:this |the )?(?:box )?(?:un)?(?:ticked|checked|blank)\b[^\n]{0,40}\b(?:if|unless|to)\b` },
    ],
  },
  'asks-again': {
    check: 'Is there a real "No", and is it remembered?',
    rules: [
      {
        find: copy`\b(?:not now|maybe later|remind me later|ask me later)\b`,
        unless: /(?:don.{1,6}?t|never|stop) (?:ask|show|remind)|no,? thanks/i,
        span: 15,
      },
    ],
  },
  'permission-ambush': {
    check: 'Does it run on load, or after the person starts something that needs it?',
    rules: [
      {
        find: /Notification\.requestPermission|requestPermissionsAsync|requestNotificationPermission|requestTrackingAuthorization|requestAuthorization\(|geolocation\.(?:getCurrentPosition|watchPosition)|getContactsAsync|OneSignal\.\w{0,40}(?:init|prompt)/gi,
      },
    ],
  },
  'forced-sign-up': {
    check: 'Does the task need an identity, or only the company?',
    rules: [
      {
        find: copy`\b(?:sign up|sign in|log in|register|create (?:an?|your)(?: free)? account) to (?:continue reading|(?:see|view|read|unlock|reveal|compare)(?: \w+){0,2} (?:prices?|pricing|articles?|results?|details|plans|story|more|offers?|photos?|reviews?))\b`,
      },
    ],
  },
  'unbacked-scarcity': {
    check: 'Where does the number come from, is it current, and what exactly does it count?',
    rules: [
      { find: copy`\b(?:only|just) ${NUMBER}(?: \w+){0,3} (?:left|remaining|available)\b` },
      { find: copy`${NUMBER}(?: \w+){0,2} left (?:in stock|at this price)\b` },
      { find: copy`\b(?:selling|going|filling up) fast\b|\balmost (?:gone|sold out)\b|\bnearly sold out\b|\bhigh demand\b|\bwhile (?:stocks?|supplies) lasts?\b|\blow (?:in )?stock\b` },
      { find: RANDOM, near: [/stock|spots|seats|rooms|\bsold\b|(?:only|just)[^\n]{0,40}\bleft\b/i], span: 1 },
    ],
  },
  'fake-deadline': {
    check: 'What starts the clock, does the deadline survive a reload, and does the offer really end?',
    rules: [
      {
        find: /(?:Date\.now\(\)|new Date\(\)\.getTime\(\)|\+\s*new Date\(\)|(?:moment|dayjs)\(\))\s*(?:\+|\.(?:add|endOf)\()|\badd(?:Minutes|Hours|Days)\(\s*new Date\(\)/g,
        near: [/countdown|deadline|\boffer|\bsale\b|discount|\bdeal\b|hurry|reserved|promo|timer\b[^\n]{0,20}\.(?:textContent|innerText|innerHTML)/i],
        span: 4,
      },
      { find: /\b\w{0,40}(?:time_?left|seconds_?left|countdown)\w{0,40}\]?\s*=\s*(?:useState\(\s*)?\(?\d{2,}/gi },
      { find: copy`\b(?:offer|sale|deal|discount|promo(?:tion)?) (?:ends|expires)\b|\bends (?:soon|tonight)\b|\btoday only\b` },
      { find: copy`\blast chance\b|\bhurry\b|\bact (?:now|fast)\b|\blimited[ -]time\b|\bdon't miss (?:out|this)\b|\b(?:cart|basket|seats?|tickets?)(?: is| are)? (?:reserved|held) for\b` },
    ],
  },
  'borrowed-crowd': {
    check: 'Is the figure real, dated and complete, including the bad reviews?',
    rules: [
      {
        find: copy`${NUMBER}\+? (?:other )?(?:people|others|visitors|shoppers|customers|travell?ers|users|guests)(?: (?:are|have|is|also|just|currently)){0,2} (?:viewing|looking|watching|bought|booked|purchased|considering|browsing)\b`,
      },
      { find: copy`\bjust (?:bought|booked|purchased|signed up|ordered|subscribed)\b|\btrusted by (?:over |more than )?${NUMBER}` },
      { find: RANDOM, near: [/viewing|viewers|watching|looking at|visitors|bought|purchased/i], span: 1 },
    ],
  },
  'inflated-anchor': {
    check: 'Was the earlier price really charged, when, and does the page say so?',
    rules: [
      { find: /\b(?:compare_?at|original|list|was|old|regular|strike(?:through)?)_?price\w{0,40}\s*[:=]\s*[^\n]{0,40}(?:\*\s*\d|\+\s*\d)/gi },
      { find: copy`\bwas:? ?(?:<[^>]{1,60}>\s*)?[$€£]\s?\d` },
      { find: /<(?:del|s|strike)\b[^>]*>|line-through/gi, near: [MONEY], span: 2 },
    ],
  },
  'loaded-recommendation': {
    check: 'Recommended on what basis, and does the page say so? Is anything paid for clearly labelled?',
    rules: [
      { find: copy`\bmost popular\b|\bbest (?:value|deal)\b|\brecommended(?: plan| choice| for you)\b|> ?recommended ?<|\bour (?:pick|recommendation)\b|\bsponsored\b|\bpromoted (?:listing|result|product)s?\b` },
      { find: /\bis_?(?:sponsored|promoted)\b/gi },
    ],
  },
  'late-fees': {
    check: 'Is this charge in the first price people see?',
    rules: [{ find: /\b(?:service|booking|processing|convenience|handling|platform|admin(?:istration)?|resort|cleaning|facility)[ _-]?(?:fee|charge)/gi }],
  },
  'smuggled-extra': {
    check: 'Did the person ask for this, or is it in the basket already?',
    rules: [
      {
        find: /\b\w{0,40}(?:cart|basket|items|add_?ons|extras)\w{0,40}(?:\.(?:push|add|append)\(|["']?\s*[:=]\s*\[)/gi,
        near: [/warranty|insurance|protection|donation|\btip\b|offset/i],
      },
      { find: /\b(?:warranty|insurance|protection|donation)["']?,?\s*["']?(?:price|amount|cost)\w{0,20}["']?\s*:/gi },
    ],
  },
  'buried-commitment': {
    check: 'Are the amount, the date and the renewal next to the button, at a readable size?',
    rules: [
      {
        find: copy`\bauto(?:matic(?:ally)?)?[ -]?renew|\brenews? (?:automatically|at|every)\b|\bthen (?:<[^>]{1,60}>\s*)?[$€£]\s?\d|\buntil (?:you )?cancel`,
        near: [/<small|text-(?:xs|2xs|\[\d{1,2}px\])|fine-?print|small-?print|disclaimer|footnote|class(?:Name)?=[^\n>]{0,60}\b(?:terms|legal|hint|caption|muted)\b|font-?size["']?\s*:\s*["']?(?:0?\.[0-7]\d*r?em|(?:\d|1[01])(?:px|\b))/i],
      },
      {
        find: copy`\b(?:start|begin|get|claim|try)(?: \w+){0,3} free(?: trial)?\b|\bfree trial\b`,
        near: [/<button|<Button|<a\b|btn|cta|onclick|onPress/i],
        unless: /[$€£]\s?\d|renews?\b|per (?:month|year)|no (?:credit )?card/i,
        span: 12,
      },
    ],
  },
  'foggy-money': {
    check: 'Is the real price beside the in-app price, and can people buy the exact amount?',
    rules: [{ find: copy`(?:\bbuy|\bget|\bpack of|\bbundle of|${NUMBER}) ?(?:more )?(?:gems|coins|diamonds|crystals|v-?bucks)\b` }],
  },
  'paid-chance': {
    check: 'Do people pay for a random reward? Are the odds shown, and could a child buy it?',
    rules: [{ find: /\bloot[ _-]?(?:box|crate)|\bgacha\b|\bmystery[ _-]?(?:box|crate|pack|egg)|\bspin to win\b/gi }],
  },
  'no-stopping-point': {
    check: 'Is there an end, and did the person turn this on?',
    rules: [
      {
        find: /\b(?:playNext|autoplay_?next|nextEpisode|fetchNextPage|onEndReached|infinite-?scroll\w*|InfiniteLoader)\b/gi,
      },
      { find: copy`\bnext (?:episode|video|lesson|story)(?: \w+){0,2} in\b` },
    ],
  },
  'hostage-streak': {
    check: 'Is a miss forgiven, or does the person pay for it in guilt or money?',
    rules: [
      { find: copy`\b(?:lose|losing|lost|break|save|protect|restore) (?:your|the)(?: [\w{}$.-]+){0,3} streak\b` },
      { find: /\bstreak[ _-]?(?:freeze|repair|saver|insurance|at[ _-]?risk)|\bstreak (?:ends|will end|is (?:about|in danger|at risk))/gi },
    ],
  },
  'bait-notification': {
    check: 'Did a person or an event the user cares about set this off?',
    rules: [
      { find: copy`\bwe miss(?:ed)? you\b|\bsomeone (?:viewed|liked|checked out)\b|\bsee who (?:viewed|liked)\b|\byou have (?:an?|1|\(1\)) (?:new )?(?:surprise|gift|reward)\b` },
    ],
  },
  'fake-progress': {
    check: 'Whose finish line is it: the user\'s, or the company\'s data wish list?',
    rules: [{ find: copy`\bprofile (?:is )?(?:only )?${NUMBER}\s*% complete\b|\bcomplete your profile\b` }],
  },
  'scoreboard-pressure': {
    check: 'Did the person choose to compete?',
    rules: [{ find: copy`\b(?:behind|ahead of|better than|worse than|less than|more than) ${NUMBER}\s*% of (?:\w+ )?(?:users|people|learners|members|players|others)\b` }],
  },
  'blocked-exit': {
    check: 'Can people leave where they joined, in as many steps?',
    rules: [
      { find: copy`${REACH_US}[^\n]{0,60}\bto (?:cancel|unsubscribe|(?:close|delete|end) your)\b` },
      { find: copy`\bto (?:cancel|unsubscribe|(?:close|delete|end) your)\b[^\n]{0,80}${REACH_US}` },
      { find: /(?:mailto|tel):/g, near: [/\bcancel(?:l?ing|lation)?\b|close (?:my|your) account|delete (?:my|your) account/i], span: 2 },
    ],
  },
  'guilt-at-the-door': {
    check: 'Does it say plainly what stops and when, or does it make leaving feel bad?',
    rules: [
      { find: copy`\bwill miss you\b|\bsorry to see you go\b|\bdon't go\b|\bbefore you (?:go|leave)\b|\bleaving (?:so soon|already)\b|\byou(?:'ll| will) lose (?:access|all|your|out|every)` },
      { find: /mouseleave|mouseout/gi, near: [/clientY|exit|popup|modal/i] },
      { find: /exit[ _-]?intent/gi },
    ],
  },
  'held-data': {
    check: 'Can people really delete their account and take their data with them?',
    rules: [{ find: copy`\bdeactivate (?:my |your |the )?account\b`, unless: /delet\w* (?:my |your |the )?(?:account|data)/i, span: Infinity }],
  },
  'false-certainty': {
    check: 'Where does the figure come from, and can the person check or question it?',
    rules: [
      { find: copy`${NUMBER}\s*% (?:confident|confidence|certain|certainty|sure|accurate|accuracy)\b` },
      { find: copy`\b(?:guaranteed|always) (?:accurate|correct)\b|\bAI[ -]verified\b|\bnever wrong\b` },
    ],
  },
  'flattering-assistant': {
    check: 'Will the assistant tell people when they are wrong?',
    rules: [
      { find: copy`\balways (?:agree with|praise|compliment|validate|affirm)\b|\b(?:never|don't|do not) (?:disagree|contradict|criti[cq]\w+|push back|correct the user)\b` },
    ],
  },
  'clingy-assistant': {
    check: 'When someone says goodbye, does the assistant let them go?',
    rules: [
      { find: copy`\bkeep (?:the |them |users? )?(?:user |users |them )?(?:engaged|talking|chatting|hooked)\b|\b(?:discourage|prevent|stop|delay)\w* (?:the |them |users? )?(?:users? )?(?:from )?(?:leaving|ending|logging off)\b` },
      { find: copy`\bi(?:'ll| will) miss (?:you|our)\b` },
    ],
  },
  'quiet-sales-pitch': {
    check: 'Is the commercial interest disclosed next to the recommendation?',
    rules: [{ find: copy`\b(?:always|subtly|preferably|whenever possible,?) (?:recommend|promote|suggest|mention|push|steer \w+ to(?:wards?)?) (?:our|the (?:premium|pro|paid|annual))\b` }],
  },
  'bent-chart': {
    check: 'Is it a bar chart? Bars need a zero baseline. Lines can start higher if the axis says so.',
    rules: [
      {
        find: /\b(?:beginAtZero|startAtZero|includeZero|fromZero)\b["']?\s*[:=]\s*\{?\s*false|\bzero["']?\s*:\s*false|['"]dataMin\b|\bsuggestedMin["']?\s*:\s*[1-9]|\bset_ylim\(\s*(?:bottom\s*=\s*)?[1-9]|\bylim\s*(?:\(|=\s*c\()\s*[1-9]|\byaxis\b[^\n]{0,60}\brange["']?\s*[=:]\s*\[\s*[1-9]/gi,
      },
      { find: /\bmin["']?\s*:\s*[1-9]/g, near: [/\bscales\b|\by(?:Axis|Axes)?["']?\s*:\s*[[{]/i] },
    ],
  },
}

// These take judgement, so no text rule covers them.
export const notCovered = ['one-sided-frame', 'hard-to-compare', 'agreeable-dashboard']

export function scanText(text) {
  const starts = [0]
  for (let at = text.indexOf('\n'); at !== -1; at = text.indexOf('\n', at + 1)) starts.push(at + 1)

  const lineOf = (index) => {
    let low = 0
    let high = starts.length - 1
    while (low < high) {
      const middle = Math.ceil((low + high) / 2)
      if (starts[middle] <= index) low = middle
      else high = middle - 1
    }
    return low
  }
  const around = (index, line, span) => {
    if (span === Infinity) return text
    const from = starts[Math.max(0, line - span)]
    const to = starts[line + span + 1] ?? text.length
    return text.slice(Math.max(from, index - REACH), Math.min(to, index + REACH))
  }

  const leads = []
  for (const [pattern, { rules }] of Object.entries(patterns)) {
    const seen = new Set()
    for (const { find, near = [], unless, span = 3 } of rules) {
      for (const match of text.matchAll(find)) {
        const line = lineOf(match.index)
        if (seen.has(line)) continue
        const context = around(match.index, line, span)
        if (near.some((expression) => context.search(expression) === -1)) continue
        if (unless && context.search(unless) !== -1) continue
        seen.add(line)
        leads.push({ pattern, line: line + 1, text: excerpt(text, match.index, starts[line], starts[line + 1] ?? text.length) })
      }
    }
  }
  return leads
}

function excerpt(text, at, start, end) {
  const from = at - start > 100 ? at - 40 : start
  const to = Math.min(end, from + 160)
  return (from > start ? '…' : '') + text.slice(from, to).trim().replace(/\s+/g, ' ') + (to < end - 1 ? '…' : '')
}

export function scanPaths(paths) {
  const leads = []
  const skipped = new Set()
  let files = 0

  const visit = (path, isRoot) => {
    const stats = statSync(path)
    const name = basename(path)
    if (stats.isDirectory()) {
      if (!isRoot && (SKIPPED_FOLDERS.has(name) || name.startsWith('.'))) {
        if (name !== '.git') skipped.add(`${name}/`)
        return
      }
      for (const entry of readdirSync(path, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        if (entry.isDirectory() || entry.isFile()) visit(join(path, entry.name), false)
      }
      return
    }
    if (!isRoot && (!EXTENSIONS.has(extname(name).toLowerCase()) || SKIPPED_FILES.test(name))) return
    if (stats.size > MAX_BYTES) {
      skipped.add(`${path} (over 1 MB)`)
      return
    }
    files += 1
    for (const lead of scanText(readFileSync(path, 'utf8'))) leads.push({ ...lead, file: path })
  }

  for (const path of paths) visit(path, true)
  return { files, leads, skipped: [...skipped].sort() }
}

function print({ files, leads, skipped }, showAll) {
  const fileCount = `${files} ${files === 1 ? 'file' : 'files'}`
  if (leads.length === 0) {
    console.log(`No leads in ${fileCount}. That doesn't clear the design, so walk the flows as well.`)
  } else {
    console.log(`${leads.length} ${leads.length === 1 ? 'lead' : 'leads'} in ${fileCount}. These are places to read, not findings.`)
  }
  for (const [pattern, { check }] of Object.entries(patterns)) {
    const found = leads.filter((lead) => lead.pattern === pattern)
    if (found.length === 0) continue
    console.log(`\n${pattern}\n  Check: ${check}`)
    const shown = showAll ? found : found.slice(0, SHOWN_PER_PATTERN)
    for (const lead of shown) console.log(`  ${lead.file}:${lead.line}  ${lead.text}`)
    if (found.length > shown.length) console.log(`  … and ${found.length - shown.length} more (--all shows them)`)
  }
  console.log(`\nRead by eye: ${notCovered.join(', ')}, and anything not in English.`)
  if (skipped.length) console.log(`Skipped: ${skipped.join(', ')}`)
}

function main(args) {
  const flags = args.filter((arg) => arg.startsWith('--'))
  const paths = args.filter((arg) => !arg.startsWith('--'))
  const unknown = flags.filter((flag) => !['--all', '--json'].includes(flag))
  if (paths.length === 0 || unknown.length) {
    if (unknown.length) console.error(`Unknown option: ${unknown.join(', ')}`)
    console.error('Usage: node scan.mjs <file or folder>... [--all] [--json]')
    return 2
  }
  let result
  try {
    result = scanPaths(paths)
  } catch (error) {
    console.error(`Couldn't read ${error.path ?? paths.join(', ')}: ${error.message}`)
    return 2
  }
  if (flags.includes('--json')) {
    const leads = result.leads.map((lead) => ({ ...lead, check: patterns[lead.pattern].check }))
    console.log(JSON.stringify({ ...result, leads, notCovered }, null, 2))
  } else {
    print(result, flags.includes('--all'))
  }
  return 0
}

// Node uses "-" as the entry point when the importing script comes from stdin.
if (process.argv[1] && process.argv[1] !== '-' && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2))
}
