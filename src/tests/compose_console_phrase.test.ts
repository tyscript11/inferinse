import assert from "node:assert/strict";
import test from "node:test";
import { compose_console_phrase } from "../app/compose_console_phrase";

test("compose_console_phrase returns parity message", () => {
  assert.equal(compose_console_phrase(), "Hello, Inference Proxyyy!");
});
