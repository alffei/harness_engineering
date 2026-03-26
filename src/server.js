import http from "node:http";
import { createApp } from "./app/wiring.js";
import { sendResponse } from "./utils/http.js";

export function createServer(options = {}) {
  const app = createApp(options);
  const server = http.createServer(async (request, response) => {
    const appResponse = await app.handle(request);
    sendResponse(response, appResponse);
  });

  return {
    server,
    telemetry: app.telemetry
  };
}
