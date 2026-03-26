import { randomUUID } from "node:crypto";
import { AppError } from "../../utils/errors.js";
import {
  completeExistingWorkItem,
  createPendingWorkItem,
  parseCreateWorkItemInput,
  parseWorkItemId
} from "./types.js";

export function createWorkItemsService({ config, repo, clock, telemetry }) {
  return {
    async listWorkItems() {
      telemetry.increment("work_items.list.calls");

      const workItems = await repo.list();
      return workItems.toSorted((left, right) => right.createdAt.localeCompare(left.createdAt));
    },

    async createWorkItem(rawInput) {
      const input = parseCreateWorkItemInput(rawInput, config);
      const workItem = createPendingWorkItem({
        id: randomUUID(),
        title: input.title,
        createdAt: clock.now().toISOString()
      });

      const created = await repo.create(workItem);
      telemetry.increment("work_items.created");
      telemetry.log("info", "work_item.created", {
        id: created.id,
        title: created.title
      });
      return created;
    },

    async completeWorkItem(rawId) {
      const id = parseWorkItemId(rawId);
      const existing = await repo.getById(id);

      if (!existing) {
        throw new AppError(`Work item ${id} was not found.`, {
          code: "NOT_FOUND",
          status: 404
        });
      }

      const next = await repo.update(id, (current) =>
        completeExistingWorkItem(current, clock.now().toISOString())
      );

      telemetry.increment("work_items.completed");
      telemetry.log("info", "work_item.completed", {
        id
      });
      return next;
    },

    async getSummary() {
      const workItems = await repo.list();
      const pending = workItems.filter((workItem) => workItem.status === "pending").length;
      const completed = workItems.length - pending;

      return {
        total: workItems.length,
        pending,
        completed
      };
    }
  };
}
