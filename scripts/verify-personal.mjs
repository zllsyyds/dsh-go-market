// SPDX-FileCopyrightText: 2026 zllsyyds
// SPDX-License-Identifier: AGPL-3.0-only
// Validate the generated catalog without checking out or executing plugin code.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = async file => JSON.parse(await readFile(new URL('../' + file, import.meta.url), 'utf8'))
const { plugins } = await read('dist/index.json')
const { plugins: sidecar } = await read('dist/dsh-go.json')
const { name, version } = await read('plugins/dsh-go-telegram.json')
const names = plugins.map(item => item.name)
assert.equal(names.length, new Set(names).size, 'Duplicate plugin in index')
assert.deepEqual(names.sort(), Object.keys(sidecar).sort(), 'Catalog and sidecar diverge')
assert.equal(sidecar[name]?.version, version, 'Telegram version mismatch')
assert.match(sidecar[name].integrity, /^sha512-[\w+/]{86}==$/, 'Missing npm integrity')
for (const item of plugins) {
  const entry = sidecar[item.name]
  assert(item.versions.some(v => v.version === entry.version), item.name + ': version mismatch')
}
console.log(plugins.length + ' plugins checked, ' + name + '@' + version)
