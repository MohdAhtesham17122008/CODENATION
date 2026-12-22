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


test('AI context builder returns an empty object for missing data', async () => {
  const { buildAIContext } = await import('../src/lib/ai/contextBuilder.js')
  assert.deepEqual(buildAIContext('show personnel', null), {})
})

test('AI context builder tolerates missing query and null collection values', async () => {
  const { buildAIContext } = await import('../src/lib/ai/contextBuilder.js')
  const context = buildAIContext(undefined, {
    locations: null,
    expeditions: null,
    personnel: null,
    cargo: null,
    inventory: null,
    emergencies: null,
  })
  assert.ok(context.expedition_overview)
  assert.equal(context.all_devices_roster, undefined)
})

test('AI context builder ignores malformed personnel entries during ID lookup', async () => {
  const { buildAIContext } = await import('../src/lib/ai/contextBuilder.js')
  const context = buildAIContext('show P-001', {
    personnel: [null, {}, { id: 'P-001', name: 'Test Operator', status: 'ACTIVE' }],
  })
  assert.equal(context.queried_devices.length, 1)
  assert.equal(context.queried_devices[0].device_id, 'P-001')
})


test('AI context builder skips null records in operational collections', async () => {
  const { buildAIContext } = await import('../src/lib/ai/contextBuilder.js')
  const context = buildAIContext('show emergencies cargo inventory expedition stations', {
    locations: [null, { id: 'L-1', name: 'Maitri', latitude: -70, longitude: 11 }],
    expeditions: [null, { id: 'EXP-1', name: 'South' }],
    emergencies: [null, { id: 'E-1', status: 'ACTIVE', latitude: -70, longitude: 11 }],
    cargo: [null, { id: 'C-1', status: 'DELAYED', priority: 'HIGH' }],
    inventory: [null, { id: 'I-1', quantity: 1, minimum_quantity: 2 }],
  })
  assert.equal(context.active_and_open_emergencies.length, 1)
  assert.equal(context.cargo_critical_and_delayed.length, 1)
  assert.equal(context.low_or_out_of_stock_inventory.length, 1)
  assert.equal(context.expeditions.length, 1)
  assert.equal(context.expedition_stations_and_sites.length, 1)
})


test('all service mappers return an empty row for null or non-object input', () => {
  for (const mapper of [expeditionToRow, cargoToRow, inventoryToRow, personnelToRow, emergencyToRow]) {
    assert.deepEqual(mapper(null), {})
    assert.deepEqual(mapper('invalid'), {})
    assert.deepEqual(mapper(['not', 'a', 'record']), {})
  }
})


test('service mappers preserve explicit null values for known database columns', () => {
  assert.deepEqual(cargoToRow({ delay_reason: null }), { delay_reason: null })
  assert.deepEqual(emergencyToRow({ resolved_at: null }), { resolved_at: null })
  assert.deepEqual(personnelToRow({ latitude: null }), { latitude: null })
})


test('service mappers omit undefined fields rather than writing them', () => {
  assert.deepEqual(expeditionToRow({ id: 'EXP-2', name: undefined }), { id: 'EXP-2' })
  assert.deepEqual(inventoryToRow({ quantity: undefined, unit: 'kg' }), { unit: 'kg' })
})


test('service mappers do not mutate the caller record', () => {
  const source = { id: 'C-2', item_name: 'Fuel', uiOnly: true }
  const before = { ...source }
  cargoToRow(source)
  assert.deepEqual(source, before)
})

test('cargo mapper preserves all declared operational fields', () => {
  const row = cargoToRow({ id: 'C-9', item_name: 'Rations', category: 'Food', quantity: 12, unit: 'box', location: 'Maitri', destination: 'Bharati', status: 'IN_TRANSIT', priority: 'HIGH', expedition_id: 'EXP-1', weight_kg: 20, delay_reason: null, created_at: '2026-01-01' })
  assert.equal(Object.keys(row).length, 13)
  assert.equal(row.delay_reason, null)
})

test('emergency mapper preserves response lifecycle fields', () => {
  const row = emergencyToRow({ id: 'E-9', status: 'ACKNOWLEDGED', reported_at: 'a', acknowledged_at: 'b', resolved_at: null, response_note: 'Team dispatched' })
  assert.equal(row.acknowledged_at, 'b')
  assert.equal(row.resolved_at, null)
  assert.equal(row.response_note, 'Team dispatched')
})
