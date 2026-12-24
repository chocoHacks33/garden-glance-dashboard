const test = require("node:test");
const assert = require("node:assert/strict");
const { careFrequency } = require("../app.js");

test("Estimate weekly watering workload from individual intervals", () => {
  assert.equal(careFrequency([]), "No schedules");
  assert.equal(careFrequency([{ wateringIntervalDays: 14 }, { wateringIntervalDays: 7 }, { wateringIntervalDays: 0 }]), "Estimated waterings per week: 1.5");
});
