// Run offline with Node 24 using node --test tests/audit-request.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { submitAuditRequest } from "../src/lib/audit-request.ts";

const fields = { email: "demo@example.invalid", from_name: "Sample" };

test("accepts only a successful response and preserves form fields", async () => {
  let sent;
  const accepted = await submitAuditRequest(fields, async (_url, init) => {
    sent = JSON.parse(init.body);
    return Response.json({ success: true });
  });
  assert.deepEqual(sent, fields);
  assert.equal(accepted, true);
});

for (const [name, send] of [
  ["provider rejection", async () => Response.json({ success: false })],
  ["HTTP failure", async () => Response.json({ success: true }, { status: 503 })],
  ["empty response", async () => new Response(null, { status: 204 })],
  ["malformed JSON", async () => new Response("<html>")],
  ["missing success", async () => Response.json({})],
  ["nonboolean success", async () => Response.json({ success: "false" })],
  ["offline", async () => { throw new TypeError("Offline"); }],
  ["cancelled", async () => { throw new DOMException("Timeout", "AbortError"); }],
]) {
  test(name + " never confirms a request", async () => {
    assert.equal(await submitAuditRequest(fields, send), false);
  });
}
