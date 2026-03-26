export function createWorkItemsConfig(environment = process.env) {
  const parsed = Number.parseInt(environment.WORK_ITEM_MAX_TITLE_LENGTH ?? "120", 10);

  return {
    maxTitleLength: Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 120
  };
}
