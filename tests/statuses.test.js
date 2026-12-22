import test from 'node:test'
import assert from 'node:assert/strict'

import {
  CARGO_STATUS,
  STOCK_STATUS,
  statusLabel,
  statusTone,
  stockStatus,
  isLowStock,
  optionsFrom,
  statusColour,
} from '../src/lib/statuses.js'

test('statusLabel returns configured labels and readable fallbacks', () => {
  assert.equal(statusLabel(CARGO_STATUS, 'IN_TRANSIT'), 'In Transit')
  assert.equal(statusLabel(CARGO_STATUS, 'WAITING_FOR_PARTS'), 'Waiting For Parts')
  assert.equal(statusLabel(CARGO_STATUS, ''), '—')
})

test('statusTone and statusColour safely fall back for unknown keys', () => {
  assert.equal(statusTone(CARGO_STATUS, 'UNKNOWN'), 'muted')
  assert.equal(statusColour(CARGO_STATUS, 'UNKNOWN'), '#a5bdc7')
  assert.equal(statusColour(CARGO_STATUS, 'DELAYED'), '#ff6a3d')
})

test('stockStatus distinguishes available, low and empty stock', () => {
  assert.equal(stockStatus({ quantity: 12, minimum_quantity: 5 }), 'AVAILABLE')
  assert.equal(stockStatus({ quantity: 5, minimum_quantity: 5 }), 'LOW_STOCK')
  assert.equal(stockStatus({ quantity: 0, minimum_quantity: 5 }), 'OUT_OF_STOCK')
  assert.equal(stockStatus({ quantity: null, minimum_quantity: 0 }), 'OUT_OF_STOCK')
  assert.equal(STOCK_STATUS.LOW_STOCK.label, 'Low Stock')
})

test('isLowStock flags both low and out-of-stock records', () => {
  assert.equal(isLowStock({ quantity: 2, minimum_quantity: 5 }), true)
  assert.equal(isLowStock({ quantity: 0, minimum_quantity: 5 }), true)
  assert.equal(isLowStock({ quantity: 8, minimum_quantity: 5 }), false)
})

test('optionsFrom returns select-friendly values in map order', () => {
  assert.deepEqual(optionsFrom(CARGO_STATUS).slice(0, 2), [
    { value: 'PLANNED', label: 'Planned' },
    { value: 'LOADED', label: 'Loaded' },
  ])
})


test('statusLabel handles unknown keys without a configured map entry', () => {
  assert.equal(statusLabel({}, 'AWAITING_REVIEW'), 'Awaiting Review')
})


test('statusLabel returns a dash for nullish keys', () => {
  assert.equal(statusLabel(CARGO_STATUS, null), '—')
})


test('statusTone uses muted for an empty status map', () => {
  assert.equal(statusTone({}, 'ANY'), 'muted')
})


test('stockStatus returns available when quantity is above minimum', () => {
  assert.equal(stockStatus({ quantity: 6, minimum_quantity: 5 }), 'AVAILABLE')
})


test('stockStatus accepts numeric database values', () => {
  assert.equal(stockStatus({ quantity: '3', minimum_quantity: '5' }), 'LOW_STOCK')
})


test('stockStatus treats a missing quantity as out of stock', () => {
  assert.equal(stockStatus({ minimum_quantity: 2 }), 'OUT_OF_STOCK')
})


test('stockStatus treats exact minimum quantity as low stock', () => {
  assert.equal(stockStatus({ quantity: 10, minimum_quantity: 10 }), 'LOW_STOCK')
})


test('isLowStock returns false above the threshold', () => {
  assert.equal(isLowStock({ quantity: 11, minimum_quantity: 10 }), false)
})


test('optionsFrom creates one option per configured status', () => {
  assert.equal(optionsFrom(CARGO_STATUS).length, Object.keys(CARGO_STATUS).length)
})


test('statusColour maps available stock to the success tone', () => {
  assert.equal(statusColour(STOCK_STATUS, 'AVAILABLE'), '#4fc98a')
})
