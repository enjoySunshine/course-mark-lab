const test = require('node:test');
const assert = require('node:assert');
const { rhumbDestination } = require('./');

test('a mark keeps its name and lands on finite coordinates', () => {
  const mark = rhumbDestination([0, 0], 1, 90, { properties: { name: 'mark' } });
  assert.equal(mark.properties.name, 'mark');
  assert.equal(mark.geometry.coordinates.length, 2);
  assert.ok(Number.isFinite(mark.geometry.coordinates[0]));
});
