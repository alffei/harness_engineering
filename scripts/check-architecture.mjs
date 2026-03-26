import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const rootDirectory = process.cwd();
const domainsDirectory = path.join(rootDirectory, "src", "domains");
const orderedLayers = ["types", "config", "repo", "service", "runtime", "ui"];

function importSpecifiers(source) {
  const results = [];
  const pattern = /from\s+["']([^"']+)["']/g;

  for (const match of source.matchAll(pattern)) {
    results.push(match[1]);
  }

  return results;
}

const domainEntries = await readdir(domainsDirectory, {
  withFileTypes: true
});
const errors = [];

for (const entry of domainEntries) {
  if (!entry.isDirectory()) {
    continue;
  }

  const domainPath = path.join(domainsDirectory, entry.name);
  const fileEntries = await readdir(domainPath, {
    withFileTypes: true
  });

  const layerFiles = new Set(
    fileEntries
      .filter((fileEntry) => fileEntry.isFile() && fileEntry.name.endsWith(".js"))
      .map((fileEntry) => fileEntry.name.replace(/\.js$/, ""))
  );

  for (const layer of orderedLayers) {
    if (!layerFiles.has(layer)) {
      errors.push(`${entry.name}: missing required layer file ${layer}.js`);
    }
  }

  for (const fileEntry of fileEntries) {
    if (!fileEntry.isFile() || !fileEntry.name.endsWith(".js")) {
      continue;
    }

    const layer = fileEntry.name.replace(/\.js$/, "");
    const layerIndex = orderedLayers.indexOf(layer);

    if (layerIndex === -1) {
      errors.push(`${entry.name}: unexpected file ${fileEntry.name}; use only known layer names.`);
      continue;
    }

    const filePath = path.join(domainPath, fileEntry.name);
    const source = await readFile(filePath, "utf8");
    const specifiers = importSpecifiers(source);

    for (const specifier of specifiers) {
      if (!specifier.startsWith(".")) {
        continue;
      }

      const resolvedPath = path.resolve(path.dirname(filePath), specifier);
      const normalized = resolvedPath.split(path.sep).join("/");

      if (normalized.includes("/src/utils/")) {
        continue;
      }

      const domainPrefix = domainPath.split(path.sep).join("/");
      if (!normalized.startsWith(domainPrefix)) {
        errors.push(
          `${entry.name}/${fileEntry.name}: cross-boundary import "${specifier}" is not allowed. Inject dependencies via app wiring or shared utils.`
        );
        continue;
      }

      const importedLayer = path.basename(resolvedPath);
      const importedLayerName = importedLayer.replace(/\.js$/, "");
      const importedLayerIndex = orderedLayers.indexOf(importedLayerName);

      if (importedLayerIndex === -1) {
        errors.push(
          `${entry.name}/${fileEntry.name}: imported non-layer file "${specifier}". Keep domain packages flat and predictable.`
        );
        continue;
      }

      if (importedLayerIndex > layerIndex) {
        errors.push(
          `${entry.name}/${fileEntry.name}: ${layer} cannot import later layer ${importedLayerName}. Allowed flow is ${orderedLayers.join(" -> ")}.`
        );
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Architecture check failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Architecture check passed.");
