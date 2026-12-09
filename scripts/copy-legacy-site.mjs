import { cpSync, copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "legacy-template");
const destination = join(root, "public", "legacy");

mkdirSync(destination, { recursive: true });

for (const file of readdirSync(source)) {
  if (file.endsWith(".html")) {
    copyFileSync(join(source, file), join(destination, file));
  }
}

cpSync(join(source, "assets"), join(destination, "assets"), {
  recursive: true,
  force: true,
});
