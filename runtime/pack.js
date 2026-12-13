const fs = require("node:fs");
const path = require("node:path");

const { createBundle } = require("./desbund");

function log(message) {
  console.log(`[Desky] ${message}`);
}

function requireFile(file) {
  if (!fs.existsSync(file)) {
    throw new Error(`Required file not found: ${file}`);
  }
}

function pack(directory = process.cwd()) {
  if (process.platform !== "win32") {
    throw new Error("Desky packaging currently requires Windows.");
  }

  if (process.arch !== "x64") {
    throw new Error("Desky packaging currently requires x64 Node.js.");
  }

  const root = path.resolve(__dirname, "..");
  const appDirectory = path.resolve(directory);

  console.log("");
  console.log("Desky Application Packager");
  console.log("==========================");
  console.log("");

  log("Validating application...");

  for (const file of ["app.xml", "style.json", "app.js"]) {
    requireFile(path.join(appDirectory, file));
  }

  let metadata = {};

  const packageFile = path.join(appDirectory, "package.json");

  if (fs.existsSync(packageFile)) {
    metadata = JSON.parse(fs.readFileSync(packageFile, "utf8"));
  }

  const config = metadata.desky || {};

  const productName = String(
    config.productName || metadata.name || path.basename(appDirectory),
  );

  const executableName = productName
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
    .replace(/[. ]+$/, "");

  if (
    !executableName ||
    /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\.|$)/i.test(executableName)
  ) {
    throw new Error("Invalid application name.");
  }

  const engineDirectory = path.join(root, "bin", "win-x64", "engine");

  const enginePath = path.join(engineDirectory, "Engine.exe");

  const launcherPath = path.join(root, "bin", "win-x64", "Launcher.exe");

  requireFile(enginePath);
  requireFile(launcherPath);
  requireFile(process.execPath);

  const outputRoot = path.join(appDirectory, "dist");

  const outputDirectory = path.join(outputRoot, "win-x64");

  if (fs.existsSync(outputDirectory)) {
    throw new Error(
      "dist/win-x64 already exists. Remove or rename it before packaging.",
    );
  }

  const resources = path.join(outputDirectory, "resources");

  const runtimeDirectory = path.join(resources, "runtime");

  fs.mkdirSync(runtimeDirectory, {
    recursive: true,
  });

  try {
    log(`Application: ${productName}`);

    log(`Version: ${metadata.version || "1.0.0"}`);

    log("Creating DESBUND archive...");

    const bundlePath = path.join(resources, "app.desbund");

    const result = createBundle(appDirectory, bundlePath, [outputRoot]);

    log(`Bundled ${result.files} files.`);

    log(`Bundle size: ${(result.size / 1024 / 1024).toFixed(2)} MB`);

    log("Copying native rendering engine...");

    fs.cpSync(engineDirectory, path.join(resources, "engine"), {
      recursive: true,
    });

    log("Bundling Node.js runtime...");

    fs.copyFileSync(process.execPath, path.join(resources, "node.exe"));

    log("Copying JavaScript runtime...");

    for (const file of ["index.js", "api.js", "pack.js", "desbund.js"]) {
      fs.copyFileSync(
        path.join(__dirname, file),
        path.join(runtimeDirectory, file),
      );
    }

    log("Preparing application launcher...");

    const executablePath = path.join(outputDirectory, `${executableName}.exe`);

    fs.copyFileSync(launcherPath, executablePath);

    console.log("");
    log("Packaging completed successfully.");
    console.log("");
    console.log(`Output: ${outputDirectory}`);
    console.log(`Executable: ${executablePath}`);
    console.log("");

    return executablePath;
  } catch (error) {
    fs.rmSync(outputDirectory, {
      recursive: true,
      force: true,
    });

    throw error;
  }
}

module.exports = {
  pack,
};
