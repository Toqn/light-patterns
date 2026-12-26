// The files refer to each other by name. This checks that every name, count and link still holds.

import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { notCovered, patterns as scanned } from '../skills/light-patterns/scripts/scan.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path) => readFileSync(join(root, path), 'utf8')
const skill = read('skills/light-patterns/SKILL.md')
const darkFile = read('skills/light-patterns/references/patterns.md')
const lightFile = read('skills/light-patterns/references/light-patterns.md')
const evidenceFile = read('skills/light-patterns/references/evidence.md')
const lawFile = read('skills/light-patterns/references/law.md')

const entries = (text) => Object.fromEntries(text.split(/^### /m).slice(1).map((part) => [part.split('\n')[0], part.split(/^## /m)[0]]))
const inCode = (text) => [...text.matchAll(/`([a-z]+(?:-[a-z]+)+)`/g)].map((match) => match[1])
const dark = entries(darkFile)
const light = entries(lightFile)
const sources = [...evidenceFile.matchAll(/^\| \*\*([a-z]+-\d{4})\*\*/gm)].map((match) => match[1])

const markdown = []
const walk = (folder) => {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'results') continue
    const path = join(folder, entry.name)
    if (entry.isDirectory()) walk(path)
    else if (entry.name.endsWith('.md')) markdown.push(path)
  }
}
walk(root)

test('SKILL.md follows the Agent Skills format', () => {
  const [, name, description] = skill.match(/^---\nname: (.+)\ndescription: (.+)\n/)
  assert.equal(name, 'light-patterns')
  assert.ok(description.length <= 1024, `description has ${description.length} characters`)
  assert.ok(skill.split('\n').length < 500)
})

test('the documented install command points to the plugin that ships the skill', () => {
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'))
  const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'))
  const entry = marketplace.plugins.find(({ name }) => name === plugin.name)
  assert.ok(entry, `marketplace is missing ${plugin.name}`)
  assert.equal(entry.source, './')
  assert.ok(read('README.md').includes(`/plugin install ${plugin.name}@${marketplace.name}`))
  assert.equal(plugin.name, skill.match(/^name: (.+)$/m)[1])
  assert.equal(plugin.license, skill.match(/^license: (.+)$/m)[1])
})

test('every dark pattern has its parts and a light pattern to replace it', () => {
  for (const [name, text] of Object.entries(dark)) {
    for (const part of ['Looks like', 'Leans on', 'Fine when', 'Instead']) assert.ok(text.includes(`- **${part}:**`), `${name} lacks "${part}"`)
    const replacements = inCode(text.split('- **Instead:**')[1])
    assert.ok(replacements.length > 0, `${name} names no replacement`)
    for (const replacement of replacements) assert.ok(light[replacement], `${name} points to ${replacement}, which doesn't exist`)
  }
})

test('every light pattern has its parts and is listed at the top', () => {
  for (const [name, text] of Object.entries(light)) {
    for (const part of ['Do', 'Example', 'Evidence', 'Turns dark when']) assert.ok(text.includes(`- **${part}:**`), `${name} lacks "${part}"`)
    assert.ok(lightFile.split('## Choosing')[0].includes(`[${name}](#${name})`), `${name} isn't listed at the top`)
  }
})

test('the bias index covers every dark pattern', () => {
  const index = darkFile.split('## By bias')[1].split(/^## /m)[0]
  assert.deepEqual([...new Set(inCode(index))].sort(), Object.keys(dark).sort())
})

test('the scanner and the law file use names that exist', () => {
  assert.deepEqual([...Object.keys(scanned), ...notCovered].sort(), Object.keys(dark).sort())
  for (const name of inCode(lawFile)) assert.ok(dark[name], `law.md mentions ${name}, which doesn't exist`)
})

test('every citation has a source', () => {
  assert.equal(new Set(sources).size, sources.length, 'a source is listed twice')
  for (const path of markdown) {
    for (const [, key] of readFileSync(path, 'utf8').matchAll(/\[([a-z]+-\d{4})\]/g)) {
      assert.ok(sources.includes(key), `${relative(root, path)} cites ${key}, which isn't in evidence.md`)
    }
  }
})

test('the counts in the text are right', () => {
  const counts = [[Object.keys(dark).length, 'dark patterns'], [Object.keys(light).length, 'light patterns|replacements'], [sources.length, 'sources']]
  for (const text of [skill, read('README.md')]) {
    for (const [count, label] of counts) {
      for (const [, stated] of text.matchAll(new RegExp(`(\\d+) (?:${label})`, 'g'))) assert.equal(Number(stated), count, label)
    }
  }
})

test('links between files work', () => {
  const slug = (heading) => heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-')
  for (const path of markdown) {
    for (const [, target] of readFileSync(path, 'utf8').matchAll(/\]\((?!https?:)([^)\s]+)\)/g)) {
      const [file, anchor] = target.split('#')
      const destination = file ? join(dirname(path), file) : path
      assert.ok(existsSync(destination), `${relative(root, path)} links to ${target}`)
      if (!anchor) continue
      const headings = [...readFileSync(destination, 'utf8').matchAll(/^#+ (.+)$/gm)].map((match) => slug(match[1]))
      assert.ok(headings.includes(anchor), `${relative(root, path)} links to ${target}, but there's no such heading`)
    }
  }
})

test('every eval case is complete', () => {
  for (const name of readdirSync(join(root, 'evals')).filter((entry) => entry !== 'results')) {
    const folder = join(root, 'evals', name)
    assert.match(readFileSync(join(folder, 'prompt.md'), 'utf8'), /^---\n[\s\S]+?\n---\n\n\S/)
    assert.match(readFileSync(join(folder, 'case.yaml'), 'utf8'), new RegExp(`^name: ${name}$`, 'm'))
    assert.ok(readdirSync(join(folder, 'graders')).length > 1, `${name} needs graders`)
    assert.ok(readdirSync(join(folder, 'files')).length > 0, `${name} needs files`)
    assert.ok(statSync(join(folder, 'place-files.sh')).mode & 0o100, `${name}/place-files.sh isn't executable`)
  }
})
