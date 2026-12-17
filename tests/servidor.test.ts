import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo, diary POST and page over HTTP", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as Record<string, unknown>;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1177");
    assert.equal(health.porta, 11770);
    const demo = await (await fetch(base + "/api/demo")).json() as Record<string, unknown>;
    assert.equal(demo.count, 6);
    const post = await fetch(base + "/api/diary", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ entries: [{ date: "2026-12-16", mood: 7, energy: 6, sensory: 4, sleep_hours: 8, tags: [] }] }),
    });
    assert.equal(post.status, 200);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ara1177-lang"));
  } finally {
    server.close();
  }
});
