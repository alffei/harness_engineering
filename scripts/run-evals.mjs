import path from "node:path";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
import { createServer } from "../src/server.js";

async function withServer(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "harness-template-evals-"));
  const dataFilePath = path.join(directory, "work-items.json");
  const { server } = createServer({ dataFilePath });

  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

await withServer(async (baseUrl) => {
  const homepage = await fetch(`${baseUrl}/`);
  assert(homepage.status === 200, "Home page should load.");
  const homepageBody = await homepage.text();
  assert(homepageBody.includes("Harness Engineering Demo"), "Home page should render the demo title.");

  const createResponse = await fetch(`${baseUrl}/api/work-items`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      title: "Capture repository rules in code"
    })
  });

  assert(createResponse.status === 201, "Work item creation should return HTTP 201.");
  const createJson = await createResponse.json();
  assert(
    createJson.workItem.title === "Capture repository rules in code",
    "Created work item title should be preserved."
  );

  const completeResponse = await fetch(
    `${baseUrl}/api/work-items/${createJson.workItem.id}/complete`,
    {
      method: "POST"
    }
  );
  assert(completeResponse.status === 200, "Completion endpoint should return HTTP 200.");

  const metricsResponse = await fetch(`${baseUrl}/api/metrics`);
  const metricsJson = await metricsResponse.json();
  assert(
    metricsJson.counters.some((entry) => entry.name === "work_items.created"),
    "Metrics should show at least one created work item."
  );

  const healthResponse = await fetch(`${baseUrl}/health`);
  const healthJson = await healthResponse.json();
  assert(healthJson.summary.completed === 1, "Health summary should reflect the completed item.");

  console.log("Evals passed.");
});
