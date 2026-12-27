// SPDX-FileCopyrightText: 2026 zllsyyds
// SPDX-License-Identifier: AGPL-3.0-only
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(root + path)
const json = path => JSON.parse(read(path))
const notice = read('THIRD_PARTY_NOTICES.md').toString()
const sha = path => createHash('sha256').update(read(path)).digest('hex')

test('Personal branch retains upstream terms and identifies its changes', () => {
  assert.equal(json('package.json').license, 'AGPL-3.0-only')
  assert.equal(json('package-lock.json').packages[''].license, 'AGPL-3.0-only')
  assert.equal(sha('LICENSE'), '0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0')
  for (const term of ['2026-12-27', 'AGPL-3.0-only', 'THIRD_PARTY_NOTICES.md'])
    assert.ok(read('README.md').includes(term), term)
  for (const term of ['2026 zllsyyds', '9b4951edfd598c218a3d2b2d9778d7774ef5f58b', '4f03e98e', '2026 DSH-TUI (ccch1mneyyy)', '2026 Leon Liu (liustack)'])
    assert.ok(notice.includes(term), term)
  for (const dir of ['scripts', 'test', '.github']) {
    for (const file of readdirSync(root + dir, {recursive: true})) {
      if (!/\.(?:m?js|cjs|ya?ml)$/.test(file)) continue
      const header = read(dir + '/' + file).toString().split('\n').slice(0, 3)
      const prefix = /\.ya?ml$/.test(file) ? '# ' : '// '
      assert.ok(header.includes(prefix + 'SPDX-License-Identifier: AGPL-3.0-only'), file)
      const own = ['verify-personal.mjs', 'licenses.test.mjs', 'workflow-pins.test.mjs', 'workflows/fork-ci.yml'].includes(file)
      assert.ok(header.includes(prefix + (own ? 'SPDX-FileCopyrightText: 2026 zllsyyds' :
        'Modified by zllsyyds on 2026-12-27. See THIRD_PARTY_NOTICES.md.')), file)
    }
  }
  const lock = json('package-lock.json').packages
  for (const name of Object.keys(json('package.json').dependencies)) {
    const { version, license } = lock['node_modules/' + name]
    assert.ok(notice.includes('[' + name + '@' + version + '](https://www.npmjs.com/package/' + name + '/v/' + version + ') · ' + license), name)
  }
})

test('Vendored schema and unmodified npm fixtures retain separate MIT notices', () => {
  assert.equal(sha('vendor/native-schema/LICENSE'), '36503e653b91f19dac25fbd245e75d660f01ff807099eabf07b02674a5ebf260')
  assert.ok(read('vendor/native-schema/README.md').includes('4f03e98e'))
  const fixtures = readdirSync(root + 'test/fixtures').filter(n => n.endsWith('.tgz'))
  assert.deepEqual(fixtures.sort(), ['liustack-modlens.tgz', 'liustack-modsearch.tgz'])
  for (const name of fixtures) {
    const path = 'test/fixtures/' + name
    const meta = json(path.replace(/\.tgz$/, '.json'))
    const pkg = meta.packument.name
    const [version] = Object.keys(meta.packument.versions)
    assert.ok(notice.includes(pkg + '@' + version))
    assert.equal(meta.source, 'https://registry.npmjs.org/' + pkg + '/-/' + pkg.split('/')[1] + '-' + version + '.tgz')
    assert.equal(meta.license, 'MIT')
    assert.equal('sha512-' + createHash('sha512').update(read(path)).digest('base64'), meta.integrity)
    const text = execFileSync('tar', ['-xOzf', root + path, 'package/LICENSE'], {encoding: 'utf8'})
    assert.match(text, /^MIT License\s+Copyright \(c\) 2026 Leon Liu \(liustack\)/)
    assert.equal(createHash('sha256').update(text).digest('hex'), 'd8b1a57b2dbde7b3ec5a82c9fa2cedfc1d5fbb00de7aa19be36c593b74ddf862')
  }
})
