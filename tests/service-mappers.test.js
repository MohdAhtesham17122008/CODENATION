import test from 'node:test'
import assert from 'node:assert/strict'
import { toRow as expeditionToRow } from '../src/services/expeditionService.js'
import { toRow as cargoToRow } from '../src/services/cargoService.js'
import { toRow as inventoryToRow } from '../src/services/inventoryService.js'
import { toRow as personnelToRow } from '../src/services/personnelService.js'
import { toRow as emergencyToRow } from '../src/services/emergencyService.js'

test('expedition mapper keeps known columns and drops UI-only properties', () => {
  assert.deepEqual(expeditionToRow({ id: 'EXP-1', name: 'South', selected: true }), { id: 'EXP-1', name: 'South' })
})

test('cargo mapper preserves delay reason and excludes unknown properties', () => {
  assert.deepEqual(cargoToRow({ id: 'C-1', delay_reason: 'Weather', extra: 1 }), { id: 'C-1', delay_reason: 'Weather' })
})

test('inventory mapper keeps quantity fields used to derive stock status', () => {
  assert.deepEqual(inventoryToRow({ quantity: 4, minimum_quantity: 5, low_stock: true }), { quantity: 4, minimum_quantity: 5 })
})

test('personnel mapper retains coordinate and status fields', () => {
  assert.deepEqual(personnelToRow({ id: 'P-1', latitude: -70, longitude: 11, status: 'ACTIVE', debug: true }), { id: 'P-1', latitude: -70, longitude: 11, status: 'ACTIVE' })
})

test('emergency mapper retains response timestamps and drops unrecognized keys', () => {
  assert.deepEqual(emergencyToRow({ id: 'E-1', acknowledged_at: '2026-01-01T00:00:00Z', resolved_at: null, ignored: true }), { id: 'E-1', acknowledged_at: '2026-01-01T00:00:00Z', resolved_at: null })
})
