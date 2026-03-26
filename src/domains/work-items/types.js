import { AppError } from "../../utils/errors.js";

export const WORK_ITEM_STATUSES = Object.freeze(["pending", "completed"]);
export const WORK_ITEMS_STORAGE_VERSION = 1;

function assertRecord(value, message) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new AppError(message, {
      code: "INVALID_INPUT",
      status: 400
    });
  }
}

function assertString(value, message) {
  if (typeof value !== "string") {
    throw new AppError(message, {
      code: "INVALID_INPUT",
      status: 400
    });
  }
}

export function parseCreateWorkItemInput(rawInput, { maxTitleLength }) {
  assertRecord(rawInput, "Work item payload must be a JSON object.");
  assertString(rawInput.title, "Work item title must be a string.");

  const title = rawInput.title.trim();

  if (title.length === 0) {
    throw new AppError("Work item title cannot be empty.", {
      code: "INVALID_INPUT",
      status: 400
    });
  }

  if (title.length > maxTitleLength) {
    throw new AppError(`Work item title must be at most ${maxTitleLength} characters.`, {
      code: "INVALID_INPUT",
      status: 400
    });
  }

  return { title };
}

export function parseWorkItemId(rawId) {
  assertString(rawId, "Work item id must be a string.");

  const id = rawId.trim();

  if (id.length === 0) {
    throw new AppError("Work item id cannot be empty.", {
      code: "INVALID_INPUT",
      status: 400
    });
  }

  return id;
}

export function createPendingWorkItem({ id, title, createdAt }) {
  return {
    id,
    title,
    status: "pending",
    createdAt,
    completedAt: null
  };
}

export function completeExistingWorkItem(workItem, completedAt) {
  assertWorkItem(workItem);

  if (workItem.status === "completed") {
    return workItem;
  }

  return {
    ...workItem,
    status: "completed",
    completedAt
  };
}

export function assertWorkItem(workItem) {
  assertRecord(workItem, "Work item must be an object.");
  assertString(workItem.id, "Work item id must be a string.");
  assertString(workItem.title, "Work item title must be a string.");
  assertString(workItem.createdAt, "Work item createdAt must be a string.");

  if (!WORK_ITEM_STATUSES.includes(workItem.status)) {
    throw new AppError("Work item status is invalid.", {
      code: "INVALID_STATE",
      status: 500
    });
  }

  if (workItem.completedAt !== null && typeof workItem.completedAt !== "string") {
    throw new AppError("Work item completedAt must be null or a string.", {
      code: "INVALID_STATE",
      status: 500
    });
  }
}

export function assertWorkItemsSnapshot(snapshot) {
  assertRecord(snapshot, "Work item snapshot must be an object.");

  if (snapshot.version !== WORK_ITEMS_STORAGE_VERSION) {
    throw new AppError(
      `Unsupported work item snapshot version ${snapshot.version ?? "unknown"}.`,
      {
        code: "INVALID_STATE",
        status: 500
      }
    );
  }

  if (!Array.isArray(snapshot.workItems)) {
    throw new AppError("Work item snapshot must contain an array named workItems.", {
      code: "INVALID_STATE",
      status: 500
    });
  }

  for (const workItem of snapshot.workItems) {
    assertWorkItem(workItem);
  }
}
