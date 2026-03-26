import path from "node:path";
import { fileURLToPath } from "node:url";
import { createWorkItemsConfig } from "../domains/work-items/config.js";
import { createWorkItemsRepo } from "../domains/work-items/repo.js";
import { createWorkItemsRuntime } from "../domains/work-items/runtime.js";
import { createWorkItemsService } from "../domains/work-items/service.js";
import { createWorkItemsUi } from "../domains/work-items/ui.js";
import { createSystemClock } from "../providers/clock/system-clock.js";
import { createJsonFileStore } from "../providers/persistence/json-file-store.js";
import { createInMemoryTelemetry } from "../providers/telemetry/in-memory-telemetry.js";
import { errorResponse, json, notFound } from "../utils/http.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const defaultDataFilePath = path.resolve(here, "../../data/work-items.json");

export function createApp({
  dataFilePath = defaultDataFilePath,
  clock = createSystemClock(),
  telemetry = createInMemoryTelemetry({ clock })
} = {}) {
  const store = createJsonFileStore({
    filePath: dataFilePath,
    seed: {
      version: 1,
      workItems: []
    }
  });
  const config = createWorkItemsConfig();
  const repo = createWorkItemsRepo({ store });
  const service = createWorkItemsService({
    config,
    repo,
    clock,
    telemetry
  });
  const runtime = createWorkItemsRuntime({ service });
  const ui = createWorkItemsUi({ runtime });
  const startedAt = clock.now();

  return {
    telemetry,

    async handle(request) {
      const started = Date.now();
      const url = new URL(request.url, "http://127.0.0.1");

      try {
        if (request.method === "GET" && url.pathname === "/") {
          return await ui.renderHomePage();
        }

        if (request.method === "GET" && url.pathname === "/health") {
          return json(200, {
            status: "ok",
            uptimeMs: clock.now().getTime() - startedAt.getTime(),
            summary: await service.getSummary()
          });
        }

        if (request.method === "GET" && url.pathname === "/api/metrics") {
          return json(200, telemetry.snapshot());
        }

        if (url.pathname.startsWith("/api/work-items")) {
          return await runtime.handleApiRequest(request, url);
        }

        return notFound();
      } catch (error) {
        telemetry.log("error", "request.failed", {
          method: request.method,
          path: url.pathname,
          message: error instanceof Error ? error.message : String(error)
        });
        return errorResponse(error);
      } finally {
        telemetry.increment("http.request.count", {
          method: request.method,
          path: url.pathname
        });
        telemetry.timing("http.request.duration_ms", Date.now() - started, {
          method: request.method,
          path: url.pathname
        });
      }
    }
  };
}
