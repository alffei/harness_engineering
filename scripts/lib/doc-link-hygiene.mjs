const workspaceAbsolutePathPattern =
  /\/Users\/[^/\s]+\/Documents\/workspace\/[^\s)\]>"'`]+/g;

export function findWorkspaceAbsolutePathMatches(document) {
  return Array.from(new Set(document.match(workspaceAbsolutePathPattern) ?? []));
}
