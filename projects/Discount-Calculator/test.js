import test from 'node:test'
import assert from 'node:assert/strict'
import { isValid, finalPrice } from './src/logic.js'
test('Sasia duhet të jetë numër i plotë nga 1 deri në 10', () => {
  for (const value of ['1','10']) assert.ok(isValid(value))
  for (const value of ['','0','11','1.5','abc']) assert.ok(!isValid(value))
})
test('Zbritja fillon te 50 €', () => {
  assert.equal(finalPrice({amount: 25},1),25)
  assert.equal(finalPrice({amount: 25},2),45)
})
