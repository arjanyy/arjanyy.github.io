import test from 'node:test'
import assert from 'node:assert/strict'
import { matches, calculate } from './src/logic.js'
import { items } from './src/data.js'
test('Kërkimi nuk dallon shkronjat e mëdha dhe kërkon dy vende', () => {
  assert.deepEqual(items.filter(x => matches(x,' ARTI ')).map(x=>x.id),[1,3])
  assert.deepEqual(items.filter(x => matches(x,'')).map(x=>x.id),[1,3,4])
})
test('Dy vende zbriten për çdo rezervim të mundshëm', () => {
  assert.deepEqual(items.filter(x=>matches(x,'')).map(calculate),[0,5,2])
})
