import { readJsonBody, json, notFound } from "../../utils/http.js";

export function createWorkItemsRuntime({ service }) {
  return {
    async handleApiRequest(request, url) {
      if (request.method === "GET" && url.pathname === "/api/work-items") {
        return json(200, {
          workItems: await service.listWorkItems()
        });
      }

      if (request.method === "POST" && url.pathname === "/api/work-items") {
        const payload = await readJsonBody(request);
        const workItem = await service.createWorkItem(payload);
        return json(201, { workItem });
      }

      const completeMatch = url.pathname.match(/^\/api\/work-items\/([^/]+)\/complete$/);
      if (request.method === "POST" && completeMatch) {
        const workItem = await service.completeWorkItem(completeMatch[1]);
        return json(200, { workItem });
      }

      return notFound("Unknown work item route.");
    },

    async getPageModel() {
      return {
        summary: await service.getSummary(),
        workItems: await service.listWorkItems()
      };
    }
  };
}
