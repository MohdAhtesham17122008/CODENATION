import test from 'node:test'
import assert from 'node:assert/strict'
import { NAV_ITEMS, NAV_GROUPS, findNavItem } from '../src/lib/navigation.js'

test('navigation ids are unique and every item belongs to a declared group', () => {
  const ids = NAV_ITEMS.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const item of NAV_ITEMS) assert.ok(NAV_GROUPS.includes(item.group))
})

test('navigation catalogue includes all core operations modules', () => {
  for (const id of ['dashboard', 'expeditions', 'personnel', 'cargo', 'inventory', 'map', 'weather', 'emergency']) {
    assert.ok(NAV_ITEMS.some((item) => item.id === id), `missing nav item: ${id}`)
  }
})

test('findNavItem returns a matching item and safely falls back to dashboard', () => {
  assert.equal(findNavItem('cargo').title, 'Cargo Tracking')
  assert.equal(findNavItem('unknown').id, 'dashboard')
})


test('navigation metadata includes readable titles, blurbs and icons', () => {
  for (const item of NAV_ITEMS) {
    assert.ok(item.title.trim())
    assert.ok(item.blurb.trim())
    assert.ok(item.icon)
  }
})

test('navigation groups contain no duplicate names', () => {
  assert.equal(new Set(NAV_GROUPS).size, NAV_GROUPS.length)
})
