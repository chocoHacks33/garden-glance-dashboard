const test = require("node:test");
const assert = require("node:assert/strict");
const { thrivingShare } = require("../app.js");

test("Show the percentage of tracked plants thriving", () => {
  assert.equal(thrivingShare([]), "No health data");
  assert.equal(thrivingShare([{ health: 'Thriving' }, { health: 'Stable' }, { health: 'Stable' }]), "33% thriving");
});
