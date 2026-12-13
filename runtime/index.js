#!/usr/bin/env node

const { spawn } = require("node:child_process");
const readline = require("node:readline");
const path = require("node:path");
const fs = require("node:fs");

const desky = require("./api");

const args = process.argv.slice(2);

if (args[0] === "pack") {
  try {
    const { pack } = require("./pack");

    pack(path.resolve(args[1] || process.cwd()));
  } catch (error) {
    console.error(`[Desky] Packaging failed: ${error.message}`);

    process.exitCode = 1;
  }
} else if (args[0] === "--help" || args[0] === "-h") {
  console.log(`

---------------------------------------------------------------------------

desky-appengine

Usage:
  desky .                                  [Run application]
  desky <directory>                        [Run application from directory]
  desky pack                               [Pack application as executable]
  desky pack <directory>                   [Pack application as executable from directory]
  desky --help                             [See available commands]

---------------------------------------------------------------------------
  `);
} else {
  launchApplication(path.resolve(args[0] || process.cwd()));
}

function launchApplication(directory) {
  const root = path.resolve(__dirname, "..");

  for (const file of ["app.xml", "style.json", "app.js"]) {
    if (!fs.existsSync(path.join(directory, file))) {
      console.error(`[Desky] Missing ${file}`);
      process.exit(1);
    }
  }

  const packagedEngine = path.join(root, "engine", "Engine.exe");

  const engineProject = path.join(root, "Engine", "Engine.csproj");

  const productionEngine = path.join(
    root,
    "bin",
    "win-x64",
    "engine",
    "Engine.exe",
  );

  let command;
  let engineArguments;

  if (fs.existsSync(packagedEngine)) {
    console.log("[Desky] Packaged application");

    command = packagedEngine;
    engineArguments = [directory];
  } else if (fs.existsSync(engineProject)) {
    console.log("[Desky] Development mode");
    console.log("[Desky] Building engine...");

    command = "dotnet";

    engineArguments = [
      "run",
      "--project",
      engineProject,
      "--configuration",
      "Debug",
      "--",
      directory,
    ];
  } else {
    console.log("[Desky] Production mode");

    if (!fs.existsSync(productionEngine)) {
      console.error("[Desky] Engine executable not found.");

      process.exit(1);
    }

    command = productionEngine;
    engineArguments = [directory];
  }

  const engine = spawn(command, engineArguments, {
    stdio: ["pipe", "pipe", "pipe"],
    windowsHide: true,
    cwd: directory,
  });

  let started = false;
  let closing = false;

  desky._connect((command) => {
    if (!closing && engine.stdin.writable && !engine.stdin.destroyed) {
      engine.stdin.write(JSON.stringify(command) + "\n");
    }
  });

  engine.stdin.on("error", (error) => {
    if (error.code !== "EPIPE") {
      console.error("[Desky]", error.message);
    }
  });

  const output = readline.createInterface({
    input: engine.stdout,
  });

  output.on("line", (line) => {
    let message;

    try {
      message = JSON.parse(line);
    } catch {
      console.log("[Engine]", line);
      return;
    }

    if (message.type === "ready" && !started) {
      started = true;

      console.log("[Desky] Application ready.");

      global.desky = desky;

      try {
        require(path.join(directory, "app.js"));
      } catch (error) {
        console.error("[Desky]", error);

        process.exitCode = 1;

        engine.kill();
      }

      return;
    }

    if (message.type === "error") {
      console.error("[Engine]", message.message);

      return;
    }

    desky._receive(message);
  });

  engine.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  engine.on("error", (error) => {
    console.error("[Desky]", error.message);

    if (error.code === "ENOENT" && command === "dotnet") {
      console.error("[Desky] Install the compatible .NET SDK.");
    }

    process.exit(1);
  });

  engine.on("exit", (code) => {
    closing = true;

    output.close();

    process.exit(process.exitCode || code || 0);
  });

  function shutdown() {
    if (closing) return;

    closing = true;

    engine.kill();
  }

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
