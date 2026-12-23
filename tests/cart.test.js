import test from "node:test";
import assert from "node:assert/strict";
import { calcTotal, countItems } from "../js/cart.js";

test("calcTotal рахує суму замовлення", () => {
  assert.equal(calcTotal([{ price: 100, quantity: 2 }, { price: 50, quantity: 1 }]), 250);
});

test("countItems рахує кількість товарів", () => {
  assert.equal(countItems([{ quantity: 2 }, { quantity: 1 }]), 3);
});
