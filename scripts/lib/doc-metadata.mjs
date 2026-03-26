import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export async function collectFiles(rootDirectory, predicate) {
  const entries = await readdir(rootDirectory, {
    withFileTypes: true
  });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(rootDirectory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath, predicate)));
      continue;
    }

    if (!predicate || predicate(fullPath)) {
      files.push(fullPath);
    }
  }

  return files;
}

export async function readText(filePath) {
  return readFile(filePath, "utf8");
}

export function parseMetadata(document) {
  return {
    status: matchLine(document, "Status"),
    updated: matchLine(document, "Updated"),
    owner: matchLine(document, "Owner"),
    purpose: matchLine(document, "Purpose")
  };
}

function matchLine(document, key) {
  const match = document.match(new RegExp(`^${key}:\\s+(.+)$`, "m"));
  return match ? match[1].trim() : null;
}
