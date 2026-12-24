const test = require("node:test");
const assert = require("node:assert/strict");
const { wateringHistory } = require("../app.js");

test("Identify the oldest recorded watering and its plant", () => {
  assert.equal(wateringHistory([]), "No watering history");
  assert.equal(wateringHistory([{}, { lastWatered: '2026-01-01' }, { name: 'Mint', lastWatered: '2025-12-31' }]), "Oldest watering: Mint on 2025-12-31");
});
