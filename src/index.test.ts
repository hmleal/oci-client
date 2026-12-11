// Smoke test: ensures the package entry stays loadable. Replace with real
// tests as modules land.
import { test } from "node:test";
import { ok } from "node:assert/strict";

test("package entry module loads", async () => {
  const mod = await import("./index.js");
  ok(mod, "entry module should import without errors");
});
