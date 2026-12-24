const test = require("node:test");
const assert = require("node:assert/strict");
const { roomDistribution } = require("../app.js");

test("Show plant inventory counts by location", () => {
  assert.equal(roomDistribution([]), "No locations");
  assert.equal(roomDistribution([{ location: 'Den' }, { location: 'Hall' }, { location: 'Den' }]), "Den: 2 · Hall: 1");
});
