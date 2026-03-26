import {
  assertWorkItem,
  assertWorkItemsSnapshot,
  WORK_ITEMS_STORAGE_VERSION
} from "./types.js";

function emptySnapshot() {
  return {
    version: WORK_ITEMS_STORAGE_VERSION,
    workItems: []
  };
}

export function createWorkItemsRepo({ store }) {
  async function readSnapshot() {
    const snapshot = await store.readJson();
    assertWorkItemsSnapshot(snapshot);
    return snapshot;
  }

  return {
    async list() {
      const snapshot = await readSnapshot();
      return snapshot.workItems;
    },

    async getById(id) {
      const snapshot = await readSnapshot();
      return snapshot.workItems.find((workItem) => workItem.id === id) ?? null;
    },

    async create(workItem) {
      assertWorkItem(workItem);
      const snapshot = await readSnapshot().catch(async (error) => {
        if (error.code === "ENOENT") {
          const fresh = emptySnapshot();
          await store.writeJson(fresh);
          return fresh;
        }

        throw error;
      });

      const nextSnapshot = {
        ...snapshot,
        workItems: [...snapshot.workItems, workItem]
      };

      await store.writeJson(nextSnapshot);
      return workItem;
    },

    async update(id, transform) {
      const snapshot = await readSnapshot();
      const index = snapshot.workItems.findIndex((workItem) => workItem.id === id);

      if (index === -1) {
        return null;
      }

      const current = snapshot.workItems[index];
      const next = transform(current);
      assertWorkItem(next);

      const workItems = snapshot.workItems.slice();
      workItems[index] = next;
      await store.writeJson({
        ...snapshot,
        workItems
      });

      return next;
    }
  };
}
