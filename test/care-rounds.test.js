const test = require("node:test");
const assert = require("node:assert/strict");
const { careRounds } = require("../app.js");

test("Group plants needing attention by room", () => {
  const basil = { name: "Basil", location: "Kitchen", health: "Needs attention" };
  assert.equal(careRounds([basil, { ...basil, name: "Mint" }, { health: "Stable" }]),
    "Kitchen: Basil, Mint");
  assert.equal(careRounds([]), "No plants flagged for attention.");
});
