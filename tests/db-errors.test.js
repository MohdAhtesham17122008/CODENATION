import test from 'node:test'
import assert from 'node:assert/strict'

import { describeDbError } from '../src/services/db.js'

test('describeDbError returns null when there is no error', () => {
  assert.equal(describeDbError(null), null)
})

test('describeDbError explains network and timeout failures', () => {
  assert.match(describeDbError({ name: 'AbortError', message: 'aborted' }), /did not answer in time/i)
  assert.match(describeDbError({ message: 'Failed to fetch' }), /internet connection/i)
})

test('describeDbError explains common Postgres constraint failures', () => {
  assert.match(describeDbError({ code: '42P01', message: 'missing relation' }), /tables are not there yet/i)
  assert.match(describeDbError({ code: '23505', message: 'duplicate' }), /already exists/i)
  assert.match(describeDbError({ code: '23514', message: 'check failed' }), /status words/i)
  assert.match(describeDbError({ code: '42501', message: 'permission denied' }), /Row Level Security/i)
})

test('describeDbError preserves an unknown error message for debugging', () => {
  assert.equal(describeDbError({ message: 'Unexpected database response' }), 'Unexpected database response')
})
