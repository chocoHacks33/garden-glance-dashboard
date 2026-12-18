const test = require("node:test");
const assert = require("node:assert/strict");
const { plants } = require("../app.js");

test("Check watering history and care intervals in sample data", () => {
  const statuses = new Set(["Thriving", "Stable", "Needs attention"]);
  for (const plant of plants) {
    const { lastWatered, wateringIntervalDays, health, name } = plant;
    assert.ok(statuses.has(health), name);
    assert.ok(Number.isInteger(wateringIntervalDays) && wateringIntervalDays > 0, name);
    assert.match(lastWatered, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(lastWatered).toISOString().slice(0, 10), lastWatered, name);
  }
});
