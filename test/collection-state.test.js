const test = require("node:test");
const assert = require("node:assert/strict");
const { renderDashboard } = require("../app.js");

test("Explain empty collections and announce count changes", () => {
  const nodes = {};
  const doc = { querySelector: key => nodes[key] ??= {} };
  renderDashboard([], doc);
  assert.match(nodes["#plant-rows"].innerHTML, /No plants/);
  renderDashboard([{ name: "Fern", moisture: 40 }], doc);
  assert.equal(nodes["#result-count"].textContent, "1 plant");
  assert.doesNotMatch(nodes["#plant-rows"].innerHTML, /No plants/);
});
