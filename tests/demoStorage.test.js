import test from 'node:test'
import assert from 'node:assert/strict'
import {createSafeStorage} from '../src/lib/demoStorage.js'

function memoryStorage() {
  const values = new Map()
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null },
    setItem(key, value) { values.set(key, String(value)) },
    removeItem(key) { values.delete(key) },
    values
  }
}

test('reads strings and returns the supplied fallback for missing keys', () => {
  const storage = memoryStorage()
  const safe = createSafeStorage(() => storage)
  storage.setItem('name', 'kizil.dev')
  assert.equal(safe.getItem('name'), 'kizil.dev')
  assert.equal(safe.getItem('missing'), null)
  assert.equal(safe.getItem('missing', 'fallback'), 'fallback')
})

test('reads JSON and safely falls back for malformed or missing values', () => {
  const storage = memoryStorage()
  const safe = createSafeStorage(() => storage)
  storage.setItem('valid', JSON.stringify({enabled: true}))
  storage.setItem('broken', '{invalid')
  assert.deepEqual(safe.getJSON('valid', {}), {enabled: true})
  assert.deepEqual(safe.getJSON('broken', {enabled: false}), {enabled: false})
  assert.deepEqual(safe.getJSON('missing', []), [])
})

test('writes strings and JSON and removes stored values', () => {
  const storage = memoryStorage()
  const safe = createSafeStorage(() => storage)
  assert.equal(safe.setItem('role', 1), true)
  assert.equal(safe.getItem('role'), '1')
  assert.equal(safe.setJSON('profile', {name: 'Demo'}), true)
  assert.deepEqual(safe.getJSON('profile', {}), {name: 'Demo'})
  assert.equal(safe.removeItem('role'), true)
  assert.equal(safe.getItem('role'), null)
})

test('fails safely when storage is unavailable or throws', () => {
  const unavailable = createSafeStorage(() => { throw new Error('blocked') })
  assert.equal(unavailable.getItem('key', 'fallback'), 'fallback')
  assert.deepEqual(unavailable.getJSON('key', []), [])
  assert.equal(unavailable.setItem('key', 'value'), false)
  assert.equal(unavailable.setJSON('key', {}), false)
  assert.equal(unavailable.removeItem('key'), false)

  const throwing = createSafeStorage(() => ({
    getItem() { throw new Error('blocked') },
    setItem() { throw new Error('blocked') },
    removeItem() { throw new Error('blocked') }
  }))
  assert.equal(throwing.getItem('key', 'fallback'), 'fallback')
  assert.equal(throwing.setJSON('key', {}), false)
  assert.equal(throwing.removeItem('key'), false)
})
