const test = require("node:test");
const assert = require("node:assert/strict");
const { plantRow } = require("../app.js");

test("Associate each health and moisture cell with its plant", () => {
  const row = plantRow({ name: "<Basil>" });
  assert.match(row, /<th scope="row" class="plant-name">&lt;Basil&gt;<\/th>/);
  assert.equal(row.match(/<td/g).length, 4);
});
