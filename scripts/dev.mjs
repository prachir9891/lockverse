import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function launch(label, cwd, args) {
  const child = spawn(process.execPath, args, {
    cwd,
    stdio: ["inherit", "pipe", "pipe"]
  });

  child.stdout.on("data", (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) console.log(`[${label}] ${line}`);
    }
  });

  child.stderr.on("data", (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) console.error(`[${label}] ${line}`);
    }
  });

  return child;
}

const api = launch("API", path.join(rootDir, "server"), ["--watch", "src/index.js"]);
const web = launch("WEB", rootDir, ["node_modules/vite/bin/vite.js", "--port", "5173"]);

function shutdown() {
  api.kill();
  web.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
