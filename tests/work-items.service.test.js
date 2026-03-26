import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createJsonFileStore } from "../src/providers/persistence/json-file-store.js";
import { createWorkItemsConfig } from "../src/domains/work-items/config.js";
import { createWorkItemsRepo } from "../src/domains/work-items/repo.js";
import { createWorkItemsService } from "../src/domains/work-items/service.js";

function createFixedClock() {
  let tick = 0;

  return {
    now() {
      const timestamp = new Date(Date.UTC(2026, 2, 26, 12, 0, tick));
      tick += 1;
      return timestamp;
    }
  };
}

function createTelemetryStub() {
  return {
    increment() {},
    timing() {},
    log() {}
  };
}

test("service creates and completes work items", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "harness-template-service-"));
  const filePath = path.join(directory, "work-items.json");
  const clock = createFixedClock();
  const store = createJsonFileStore({
    filePath,
    seed: {
      version: 1,
      workItems: []
    }
  });
  const repo = createWorkItemsRepo({ store });
  const service = createWorkItemsService({
    config: createWorkItemsConfig(),
    repo,
    clock,
    telemetry: createTelemetryStub()
  });

  const created = await service.createWorkItem({
    title: "  Ship the sample harness  "
  });

  assert.equal(created.title, "Ship the sample harness");
  assert.equal(created.status, "pending");

  const completed = await service.completeWorkItem(created.id);

  assert.equal(completed.status, "completed");
  assert.match(completed.completedAt, /2026-03-26T12:00:01.000Z/);

  const stored = JSON.parse(await readFile(filePath, "utf8"));
  assert.equal(stored.workItems.length, 1);
  assert.equal(stored.workItems[0].status, "completed");
});
