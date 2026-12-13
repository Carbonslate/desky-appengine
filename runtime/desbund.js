const fs = require("node:fs");
const path = require("node:path");

const MAGIC = Buffer.from("DESBUND\0", "ascii");
const VERSION = 1;

function createBundle(directory, destination, exclusions = []) {
  const root = path.resolve(directory);
  const output = path.resolve(destination);

  const excluded = new Set(exclusions.map((file) => path.resolve(file)));

  const entries = [];
  const contents = [];

  let offset = 0;

  function walk(current) {
    const children = fs.readdirSync(current, {
      withFileTypes: true,
    });

    children.sort((a, b) => a.name.localeCompare(b.name));

    for (const child of children) {
      const fullPath = path.join(current, child.name);

      if (
        excluded.has(fullPath) ||
        fullPath === output ||
        child.name === ".git" ||
        child.name === ".env" ||
        child.name.startsWith(".env.") ||
        child.name === ".npmrc"
      ) {
        continue;
      }

      if (child.isSymbolicLink()) {
        throw new Error(`Symbolic links are not supported: ${fullPath}`);
      }

      if (child.isDirectory()) {
        walk(fullPath);
        continue;
      }

      if (!child.isFile()) continue;

      const relativePath = path
        .relative(root, fullPath)
        .split(path.sep)
        .join("/");

      const data = fs.readFileSync(fullPath);

      entries.push({
        path: relativePath,
        offset,
        size: data.length,
      });

      contents.push(data);
      offset += data.length;
    }
  }

  walk(root);

  const header = Buffer.from(
    JSON.stringify({
      format: "DESBUND",
      version: VERSION,
      files: entries,
    }),
    "utf8",
  );

  const prefix = Buffer.alloc(16);

  MAGIC.copy(prefix, 0);

  prefix.writeUInt32LE(VERSION, 8);
  prefix.writeUInt32LE(header.length, 12);

  fs.mkdirSync(path.dirname(output), {
    recursive: true,
  });

  fs.writeFileSync(output, Buffer.concat([prefix, header, ...contents]));

  return {
    files: entries.length,
    size: fs.statSync(output).size,
  };
}

module.exports = {
  createBundle,
};
