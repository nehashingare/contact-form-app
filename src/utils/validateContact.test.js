import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateContact } from "./validateContact.js";

const valid = { name: "Neha", email: "neha@example.com", message: "Hello" };

describe("Contact form validation", () => {
  it("accepts a complete form", () => {
    assert.equal(validateContact(valid), "");
  });
  it("rejects an empty name", () => {
    assert.notEqual(validateContact({ ...valid, name: "  " }), "");
  });
  it("rejects an empty message", () => {
    assert.notEqual(validateContact({ ...valid, message: "" }), "");
  });
  it("rejects an invalid email", () => {
    assert.match(validateContact({ ...valid, email: "neha@" }), /valid email/);
  });
  it("demonstrates a failing test", () => {
    assert.equal(2 + 2, 5);
  });
});
