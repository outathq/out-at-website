import assert from "node:assert/strict";
import test from "node:test";

import { onRequest, onRequestPost } from "../functions/api/join.js";

test("rejects requests when the endpoint is not configured", async () => {
  const form = new FormData();
  form.set("email", "person@example.test");
  const request = new Request("https://example.test/api/join", { method: "POST", body: form });
  const response = await onRequestPost({ request, env: {} });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).ok, false);
});

test("forwards a submission without exposing the endpoint", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => {
    globalThis.fetch = originalFetch;
  });

  let forwarded;
  globalThis.fetch = async (url, options) => {
    forwarded = { url, options };
    return new Response("ok", { status: 200 });
  };

  const form = new FormData();
  form.set("email", "person@example.test");
  const request = new Request("https://example.test/api/join", { method: "POST", body: form });
  const endpoint = "https://script.example.test/submit";
  const response = await onRequestPost({ request, env: { JOIN_FORM_ENDPOINT: endpoint } });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).ok, true);
  assert.equal(forwarded.url, endpoint);
  assert.equal(forwarded.options.method, "POST");
  assert.equal(forwarded.options.body.get("email"), "person@example.test");
  assert.ok(forwarded.options.body.get("submitted_at"));
  assert.ok(forwarded.options.body.get("source"));
});

test("converts an upstream rejection into a safe gateway error", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => new Response("private upstream detail", { status: 500 });

  const request = new Request("https://example.test/api/join", {
    method: "POST",
    body: new FormData(),
  });
  const response = await onRequestPost({
    request,
    env: { JOIN_FORM_ENDPOINT: "https://script.example.test/submit" },
  });
  const body = await response.json();

  assert.equal(response.status, 502);
  assert.equal(body.ok, false);
  assert.doesNotMatch(JSON.stringify(body), /private upstream detail|script\.example/);
});

test("rejects unsupported methods", async () => {
  const response = await onRequest();
  assert.equal(response.status, 405);
});

