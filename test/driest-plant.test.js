const test = require("node:test");
const assert = require("node:assert/strict");
const { driestPlant } = require("../app.js");

test("Identify all plants tied for lowest moisture", () => {
  assert.equal(driestPlant([]), "No readings");
  assert.equal(driestPlant([{ name: 'A', moisture: 0 }, { name: 'B', moisture: 0 }, { moisture: 12 }]), "Lowest at 0%: A, B");
});
