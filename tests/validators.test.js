import test from "node:test";
import assert from "node:assert/strict";

import {
  isValidEmail,
  isValidUsername,
  isValidAge
} from "../src/validators.js";

test("validates email addresses", () => {
  assert.equal(isValidEmail("user@example.com"), true);
  assert.equal(isValidEmail("invalid-email"), false);
});

test("validates usernames", () => {
  assert.equal(isValidUsername("dev_user"), true);
  assert.equal(isValidUsername("ab"), false);
});

test("validates age boundaries", () => {
  assert.equal(isValidAge(18), true);
  assert.equal(isValidAge(17), false);
  assert.equal(isValidAge(121), false);
});
