import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createServer } from "../src/server.js";

async function withServer(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "harness-template-server-"));
  const dataFilePath = path.join(directory, "work-items.json");
  const { server } = createServer({ dataFilePath });

  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    await run(baseUrl);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
  }
}

test("server exposes health, create, list, complete, and metrics endpoints", async () => {
  await withServer(async (baseUrl) => {
    const health = await fetch(`${baseUrl}/health`);
    assert.equal(health.status, 200);
    const healthJson = await health.json();
    assert.equal(healthJson.status, "ok");

    const createdResponse = await fetch(`${baseUrl}/api/work-items`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({ title: "Verify the harness" })
    });

    assert.equal(createdResponse.status, 201);
    const createdJson = await createdResponse.json();
    assert.equal(createdJson.workItem.title, "Verify the harness");

    const listResponse = await fetch(`${baseUrl}/api/work-items`);
    const listJson = await listResponse.json();
    assert.equal(listJson.workItems.length, 1);

    const completeResponse = await fetch(
      `${baseUrl}/api/work-items/${createdJson.workItem.id}/complete`,
      {
        method: "POST"
      }
    );
    const completeJson = await completeResponse.json();
    assert.equal(completeJson.workItem.status, "completed");

    const metricsResponse = await fetch(`${baseUrl}/api/metrics`);
    const metricsJson = await metricsResponse.json();
    assert.ok(metricsJson.counters.length >= 1);
    assert.ok(metricsJson.timings.length >= 1);
  });
});
