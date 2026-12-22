import test from 'node:test'
import assert from 'node:assert/strict'
import { ROLES, ROLE_KEYS, DEFAULT_ROLE, getRole, roleLabel, rolesThatCanRespond, checkOperatorName } from '../src/lib/roles.js'

test('role catalogue contains four known roles and a valid default', () => {
  assert.deepEqual(ROLE_KEYS, ['ADMIN', 'COMMANDER', 'LOGISTICS', 'SCIENTIST'])
  assert.ok(ROLES[DEFAULT_ROLE])
  assert.equal(getRole('MISSING'), null)
})

test('role labels and incident response permissions stay consistent', () => {
  assert.equal(roleLabel('SCIENTIST'), 'Field Scientist')
  assert.equal(roleLabel('MISSING'), 'Unknown role')
  assert.deepEqual(rolesThatCanRespond(), ['System Administrator', 'Expedition Commander'])
})

test('operator names are trimmed and repeated spaces are normalized', () => {
  assert.deepEqual(checkOperatorName('  Ada   Lovelace  '), { name: 'Ada Lovelace' })
})

test('operator name validation rejects empty, too short, too long and unsafe input', () => {
  assert.ok(checkOperatorName(' ').error)
  assert.ok(checkOperatorName('A').error)
  assert.ok(checkOperatorName('A'.repeat(41)).error)
  assert.ok(checkOperatorName('<script>').error)
})


test('role permission flags match the intended responsibility boundaries', () => {
  assert.equal(ROLES.ADMIN.canManage, true)
  assert.equal(ROLES.ADMIN.canRespond, true)
  assert.equal(ROLES.COMMANDER.canManage, true)
  assert.equal(ROLES.COMMANDER.canRespond, true)
  assert.equal(ROLES.LOGISTICS.canManage, true)
  assert.equal(ROLES.LOGISTICS.canRespond, false)
  assert.equal(ROLES.SCIENTIST.canManage, false)
  assert.equal(ROLES.SCIENTIST.canRespond, false)
})

test('operator name validation accepts supported punctuation', () => {
  assert.deepEqual(checkOperatorName("  O'Neil-Smith.  "), { name: "O'Neil-Smith." })
})
