/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

const inputDir = process.argv[2];
const outputDir = process.argv[3];

if (!inputDir || !outputDir) {
  console.error("Usage: node copy-prisma-assets.cjs <inputDir> <outputDir>");
  process.exit(1);
}

function copyDir(src, dst) {
  if (!fs.existsSync(src)) {
    console.log("SKIP missing:", src);
    return false;
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
  console.log("COPIED:", src, "->", dst);
  return true;
}

// 1) Copy Prisma engines + runtime files (where Prisma expects them)
const copiedPrismaNodeModules = copyDir(
  path.join(inputDir, "node_modules", ".prisma"),
  path.join(outputDir, "node_modules", ".prisma")
);

// 2) Copy @prisma runtime JS
copyDir(
  path.join(inputDir, "node_modules", "@prisma"),
  path.join(outputDir, "node_modules", "@prisma")
);

// 3) Optional: also copy engines to /var/task/.prisma as fallback
// Prisma searches "/.prisma/client" as shown in your error.
if (copiedPrismaNodeModules) {
  copyDir(
    path.join(inputDir, "node_modules", ".prisma", "client"),
    path.join(outputDir, ".prisma", "client")
  );
}

// 4) Copy schema folder (optional)
copyDir(
  path.join(inputDir, "packages", "infra-postgres", "prisma"),
  path.join(outputDir, "prisma")
);

// 5) Assert engine presence (fail build early if missing)
const engineFile = path.join(inputDir, "node_modules", ".prisma", "client", "libquery_engine-rhel-openssl-3.0.x.so.node");
if (!fs.existsSync(engineFile)) {
  console.error("ERROR: Missing Linux Prisma engine:", engineFile);
  console.error("Did you run prisma generate with binaryTargets including rhel-openssl-3.0.x?");
  process.exit(2);
} else {
  console.log("OK: Found Linux Prisma engine:", engineFile);
}
