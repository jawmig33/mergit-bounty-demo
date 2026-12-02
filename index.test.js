import { test } from "node:test";
import assert from "node:assert/strict";
import { add, subtract } from "./index.js";

test("add sums two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract returns a minus b", () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
});

test("subtract handles zero and negatives", () => {
  assert.equal(subtract(0, 0), 0);
  assert.equal(subtract(7, 0), 7);
  assert.equal(subtract(0, 7), -7);
  assert.equal(subtract(-4, -6), 2);
});

test("subtract handles decimals within float tolerance", () => {
  assert.ok(Math.abs(subtract(0.3, 0.1) - 0.2) < 1e-9);
});
