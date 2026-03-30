import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { findWorkspaceAbsolutePathMatches } from "../scripts/lib/doc-link-hygiene.mjs";

const rootDirectory = path.resolve(import.meta.dirname, "..");

test("doc link hygiene helper finds workspace-specific absolute paths", () => {
  const source = `
    Read [README](/Users/chenpf/Documents/workspace/harness_engineering/README.md)
    before editing.
  `;

  assert.deepEqual(findWorkspaceAbsolutePathMatches(source), [
    "/Users/chenpf/Documents/workspace/harness_engineering/README.md"
  ]);
});

test("verify script includes doc gardening in the default verification loop", async () => {
  const packageJson = JSON.parse(await readFile(path.join(rootDirectory, "package.json"), "utf8"));

  assert.match(packageJson.scripts.verify, /\bnpm run docs:garden\b/);
});
