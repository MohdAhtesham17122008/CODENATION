import test from 'node:test'
import assert from 'node:assert/strict'
import { describeWeatherCode, windDirection, assessConditions, OPS_LIMITS, WEATHER_SOURCE } from '../src/services/weatherService.js'

test('weather codes have readable labels and unknown values remain visible', () => {
  assert.equal(describeWeatherCode(0), 'Clear sky')
  assert.equal(describeWeatherCode(95), 'Thunderstorm')
  assert.equal(describeWeatherCode(999), 'Code 999')
  assert.equal(describeWeatherCode(null), '—')
})

test('wind direction rounds to the nearest compass point', () => {
  assert.equal(windDirection(0), 'N')
  assert.equal(windDirection(90), 'E')
  assert.equal(windDirection(225), 'SW')
  assert.equal(windDirection(360), 'N')
  assert.equal(windDirection(null), '—')
})

test('operations assessment applies grounded, hazardous and marginal thresholds', () => {
  assert.equal(assessConditions({ windGusts: OPS_LIMITS.GROUNDED.gusts }).key, 'GROUNDED')
  assert.equal(assessConditions({ windGusts: OPS_LIMITS.HAZARDOUS.gusts }).key, 'HAZARDOUS')
  assert.equal(assessConditions({ windGusts: OPS_LIMITS.MARGINAL.gusts }).key, 'MARGINAL')
  assert.equal(assessConditions({ windGusts: 10, windChill: 0 }).key, 'CLEAR')
})

test('missing readings and low-visibility weather are not reported as clear', () => {
  assert.equal(assessConditions({}).key, 'UNKNOWN')
  assert.equal(assessConditions({ windGusts: 10, windChill: 0, code: 45 }).key, 'MARGINAL')
  assert.equal(WEATHER_SOURCE.LIVE, 'LIVE')
  assert.equal(WEATHER_SOURCE.FALLBACK, 'FALLBACK')
})


test('windDirection maps representative compass sectors', () => {
  assert.equal(windDirection(45), 'NE')
  assert.equal(windDirection(180), 'S')
  assert.equal(windDirection(270), 'W')
})


test('windDirection returns a dash for non-numeric input', () => {
  assert.equal(windDirection('north'), '—')
})


test('assessConditions grounds a site at the wind chill limit', () => {
  assert.equal(assessConditions({ windGusts: 0, windChill: OPS_LIMITS.GROUNDED.windChill }).key, 'GROUNDED')
})


test('assessConditions marks the hazardous wind chill boundary', () => {
  assert.equal(assessConditions({ windGusts: 0, windChill: OPS_LIMITS.HAZARDOUS.windChill }).key, 'HAZARDOUS')
})


test('describeWeatherCode recognizes snow grains', () => {
  assert.equal(describeWeatherCode(77), 'Snow grains')
})


test('windDirection wraps a full 360 degree rotation to north', () => {
  assert.equal(windDirection(360), 'N')
})


test('weather assessment prioritizes the strongest operational restriction', () => {
  assert.equal(assessConditions({ windGusts: OPS_LIMITS.GROUNDED.gusts, windChill: -5 }).key, 'GROUNDED')
  assert.equal(assessConditions({ windGusts: 0, windChill: OPS_LIMITS.MARGINAL.windChill }).key, 'MARGINAL')
})

test('weather condition assessment treats invalid measurements as unknown', () => {
  assert.equal(assessConditions({ windGusts: 'unknown', windChill: 'unknown' }).key, 'UNKNOWN')
})

test('weather descriptions retain a readable fallback for unrecognized codes', () => {
  assert.match(describeWeatherCode(12345), /12345/)
})
