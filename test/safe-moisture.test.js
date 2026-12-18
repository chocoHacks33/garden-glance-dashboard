const test = require("node:test");
const assert = require("node:assert/strict");
const { plantRow } = require("../app.js");

test("Validate moisture before rendering plant rows", () => {
  for (const moisture of ["<img>", null, NaN, -1, 101]) {
    const row = plantRow({ moisture });
    assert.match(row, /Unavailable/);
    assert.doesNotMatch(row, /<img>/);
  }
  assert.match(plantRow({ moisture: 0 }), />0%</);
});
