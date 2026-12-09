import { cpSync, copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const destination = join(root, "public", "legacy");

mkdirSync(destination, { recursive: true });

for (const file of readdirSync(root)) {
  if (file.endsWith(".html")) {
    copyFileSync(join(root, file), join(destination, file));
  }
}

cpSync(join(root, "assets"), join(destination, "assets"), {
  recursive: true,
  force: true,
});
