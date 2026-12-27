// SPDX-FileCopyrightText: 2026 zllsyyds
// SPDX-License-Identifier: AGPL-3.0-only
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const dir = new URL('../.github/workflows/', import.meta.url)
const read = file => readFileSync(new URL(file, dir), 'utf8')

test('All market workflows use immutable actions and one exact Node.js version', () => {
  const versions = new Set()
  const actions = new Map()
  for (const file of readdirSync(dir).filter(f => /\.ya?ml$/.test(f))) {
    const yaml = read(file)
    for (const line of yaml.split('\n')) {
      if (/^\s*(?:-\s*)?uses\s*:/.test(line)) {
        const match = line.match(/uses:\s+([\w.-]+\/[\w.-]+)@([a-f0-9]{40})\s+# (v\d+\.\d+\.\d+)\s*$/)
        assert.ok(match, file + ': ' + line)
        const [, name, sha, tag] = match
        if (actions.has(name)) assert.equal(actions.get(name), sha + tag, name)
        actions.set(name, sha + tag)
      }
      if (/^\s*node-version:/.test(line)) {
        const match = line.match(/node-version:\s+'(\d+\.\d+\.\d+)'$/)
        assert.ok(match, line)
        versions.add(match[1])
      }
    }
    if (yaml.includes('actions/setup-node@')) {
      assert.match(yaml, /^\s*node-version:/m)
      assert.match(yaml, /run: npm ci --ignore-scripts/)
    }
  }
  assert.ok(actions.size > 0)
  assert.equal(versions.size, 1)
  const pkg = JSON.parse(read('../../package.json'))
  const lock = JSON.parse(read('../../package-lock.json'))
  for (const [name, version] of Object.entries(pkg.dependencies)) {
    assert.equal(version, lock.packages['node_modules/' + name].version)
  }
})

test('Closed submissions skip the checkout, inspection and build', async () => {
  const job = read('check.yml').split('\n  auto-merge:')[0]
  const [, resolve, ...steps] = job.split('\n      - ')
  const script = resolve.split('script: |\n')[1].split('\n      #')[0]
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor
  const github = { rest: { pulls: { get: async () => ({data: {state: 'closed'}}) } } }
  await new AsyncFunction('github','context','core',script)(
    github, { payload: { inputs: { pr: '123' } }, repo: {} },
    { info() {}, setOutput() { assert.fail('Closed PR produced an output') } })
  assert.ok(steps.length > 0)
  for (const step of steps) assert.match(step, /if: (?:always\(\) && )?steps.resolve.outputs.head != ''/)
})
