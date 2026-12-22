import test from 'node:test'
import assert from 'node:assert/strict'

import {
  formatDate,
  formatDateTime,
  formatNumber,
  formatQuantity,
  clampPercent,
  nextId,
  formatCoords,
  timeAgo,
} from '../src/lib/format.js'

test('formatDate and formatDateTime handle missing and invalid input', () => {
  assert.equal(formatDate(null), '—')
  assert.equal(formatDate('not-a-date'), '—')
  assert.equal(formatDateTime('not-a-date'), '—')
  assert.notEqual(formatDate('2026-01-15T00:00:00.000Z'), '—')
})

test('formatNumber and formatQuantity preserve safe empty states', () => {
  assert.equal(formatNumber(null), '—')
  assert.equal(formatNumber('bad'), '—')
  assert.equal(formatNumber(1200), Number(1200).toLocaleString())
  assert.equal(formatQuantity(null, 'kg'), '—')
  assert.equal(formatQuantity(12, 'kg'), '12 kg')
  assert.equal(formatQuantity(12, ''), formatNumber(12))
})

test('clampPercent bounds numeric values', () => {
  assert.equal(clampPercent(-10), 0)
  assert.equal(clampPercent(45), 45)
  assert.equal(clampPercent(150), 100)
  assert.equal(clampPercent('not-a-number'), 0)
})

test('nextId increments the largest numeric suffix', () => {
  assert.equal(nextId([{ id: 'C-002' }, { id: 'C-009' }], 'C'), 'C-010')
  assert.equal(nextId([], 'P', 4), 'P-0001')
  assert.equal(nextId(null, 'X'), 'X-001')
})

test('formatCoords uses hemispheres and handles missing coordinates', () => {
  assert.equal(formatCoords(null, 10), '—')
  assert.equal(formatCoords(-70.7667, 11.7333), '70.767°S, 11.733°E')
  assert.equal(formatCoords(10, -20), '10.000°N, 20.000°W')
})

test('timeAgo handles missing and invalid timestamps', () => {
  assert.equal(timeAgo(null), '—')
  assert.equal(timeAgo('invalid'), '—')
  assert.equal(timeAgo(new Date(Date.now() + 60_000).toISOString()), 'just now')
})


test('formatQuantity keeps a real zero visible', () => {
  assert.equal(formatQuantity(0, 'kg'), '0 kg')
})


test('formatQuantity accepts numeric strings', () => {
  assert.equal(formatQuantity('25', 'boxes'), '25 boxes')
})


test('clampPercent accepts numeric strings', () => {
  assert.equal(clampPercent('72'), 72)
})


test('clampPercent safely bounds infinite values', () => {
  assert.equal(clampPercent(Infinity), 100)
  assert.equal(clampPercent(-Infinity), 0)
})


test('nextId ignores identifiers without a numeric suffix', () => {
  assert.equal(nextId([{ id: 'CARGO' }, { id: 'C-004' }, { id: 'TEMP-X' }], 'C'), 'C-005')
})


test('nextId does not truncate a suffix larger than the pad width', () => {
  assert.equal(nextId([{ id: 'ITEM-999' }], 'ITEM'), 'ITEM-1000')
})


test('formatCoords formats southern and western coordinates', () => {
  assert.equal(formatCoords(-12.5, -45.25, 2), '12.50°S, 45.25°W')
})


test('formatCoords treats the equator and prime meridian as north and east', () => {
  assert.equal(formatCoords(0, 0), '0.000°N, 0.000°E')
})


test('timeAgo labels future timestamps as just now', () => {
  assert.equal(timeAgo(new Date(Date.now() + 3_600_000).toISOString()), 'just now')
})


test('formatCoords accepts numeric strings and rejects invalid ranges', () => {
  assert.equal(formatCoords('-12.5', '45.25', 2), '12.50°S, 45.25°E')
  assert.equal(formatCoords('north', 10), '—')
  assert.equal(formatCoords(91, 10), '—')
  assert.equal(formatCoords(10, 181), '—')
})

test('formatUtcClock safely handles invalid date inputs', async () => {
  const { formatUtcClock } = await import('../src/lib/format.js')
  assert.equal(formatUtcClock('not-a-date'), '—')
  assert.equal(formatUtcClock(new Date('invalid')), '—')
  assert.match(formatUtcClock(new Date('2026-01-01T12:34:56Z')), /12:34:56 UTC/)
})


test('formatDate and formatDateTime safely reject invalid dates', () => {
  assert.equal(formatDate('invalid'), '—')
  assert.equal(formatDateTime('invalid'), '—')
  assert.equal(formatDate(''), '—')
})


test('formatNumber and formatQuantity handle zero and numeric strings', () => {
  assert.equal(formatNumber(0), '0')
  assert.equal(formatNumber('1250'), '1,250')
  assert.equal(formatQuantity(0, 'kg'), '0 kg')
})


test('clampPercent bounds finite numeric values', () => {
  assert.equal(clampPercent(-10), 0)
  assert.equal(clampPercent(150), 100)
  assert.equal(clampPercent('42'), 42)
})


test('nextId ignores identifiers without numeric suffixes', () => {
  assert.equal(nextId([{ id: 'cargo' }, { id: 'C-004' }], 'C'), 'C-005')
})

test('formatCoords supports zero latitude and longitude', () => {
  assert.equal(formatCoords(0, 0), '0.000°N, 0.000°E')
})
