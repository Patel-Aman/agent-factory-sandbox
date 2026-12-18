import assert from "node:assert/strict";
import { test } from "node:test";
import { sum, multiply } from "../src/math.js";

test("sum adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});

test("multiply multiplies positive numbers", () => {
  assert.equal(multiply(2, 3), 6);
});

test("multiply by zero returns zero", () => {
  assert.equal(multiply(5, 0), 0);
  assert.equal(multiply(0, 7), 0);
});

test("multiply handles negative numbers", () => {
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(2, -3), -6);
  assert.equal(multiply(-2, -3), 6);
});
