import path from "node:path";
import { collectFiles, parseMetadata, readText } from "./lib/doc-metadata.mjs";
import { findWorkspaceAbsolutePathMatches } from "./lib/doc-link-hygiene.mjs";

const rootDirectory = process.cwd();
const docsDirectory = path.join(rootDirectory, "docs");
const now = new Date();
const staleThresholdDays = 90;

const markdownFiles = [
  ...(await collectFiles(docsDirectory, (filePath) => filePath.endsWith(".md"))),
  ...["AGENTS.md", "ARCHITECTURE.md", "README.md", "README.en.md"].map((filePath) =>
    path.join(rootDirectory, filePath)
  )
];
const issues = [];

for (const filePath of markdownFiles) {
  const relativePath = path.relative(rootDirectory, filePath);
  const contents = await readText(filePath);
  const metadata = parseMetadata(contents);

  if (!metadata.updated) {
    issues.push(`${relativePath}: missing Updated metadata.`);
    continue;
  }

  const updatedAt = new Date(metadata.updated);
  const ageDays = (now.getTime() - updatedAt.getTime()) / (24 * 60 * 60 * 1000);

  if (ageDays > staleThresholdDays) {
    issues.push(`${relativePath}: older than ${staleThresholdDays} days.`);
  }

  const absolutePathMatches = findWorkspaceAbsolutePathMatches(contents);
  if (absolutePathMatches.length > 0) {
    issues.push(`${relativePath}: replace workspace-specific absolute paths with relative links.`);
  }
}

if (issues.length === 0) {
  console.log("Doc gardener found no issues.");
} else {
  console.log("Doc gardener report:");
  for (const issue of issues) {
    console.log(`- ${issue}`);
  }
  process.exitCode = 1;
}
