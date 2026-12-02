const { spawnSync } = require("child_process");
const path = require("path");

const scripts = [
  "extractExif.js",
  "generateDisplayWebPs.js",
  "generateThumbnails.js",
  "reorderJson.js",
];
const scriptsDir = __dirname;

for (const script of scripts) {
  console.log(`\nRunning ${script}...`);
  const result = spawnSync(process.execPath, [path.join(scriptsDir, script)], {
    cwd: path.join(scriptsDir, ".."),
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exitCode = result.status === null ? 1 : result.status;
    break;
  }
}
