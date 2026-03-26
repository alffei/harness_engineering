import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export function createJsonFileStore({ filePath, seed }) {
  return {
    async readJson() {
      try {
        const raw = await readFile(filePath, "utf8");
        return JSON.parse(raw);
      } catch (error) {
        if (error && error.code === "ENOENT") {
          await this.writeJson(seed);
          return structuredClone(seed);
        }

        throw error;
      }
    },

    async writeJson(value) {
      await mkdir(path.dirname(filePath), { recursive: true });
      const tempFilePath = `${filePath}.tmp`;
      await writeFile(tempFilePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
      await rename(tempFilePath, filePath);
    }
  };
}
