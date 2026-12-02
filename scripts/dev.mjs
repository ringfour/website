import { spawnSync } from "node:child_process";

const args = ["--parallel", "--filter", "@ringfour/web", "--filter", "@ringfour/docs", "run", "dev"];
const options = { stdio: "inherit" };
let result = spawnSync("corepack", ["pnpm", ...args], options);
if (result.error?.code === "ENOENT") {
  result = spawnSync("pnpm", args, options);
}
if (result.error) {
  console.error(result.error.message);
}
process.exitCode = result.status ?? 1;
