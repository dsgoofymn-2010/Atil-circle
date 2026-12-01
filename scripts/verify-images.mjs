import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const manifestPath = path.join(root, "image-manifest.json");
const outputDirectory = path.resolve(
  process.argv[2] ?? path.join(root, "dist", "assets", "originals"),
);

function fail(message) {
  console.error(`\nIMAGE INTEGRITY FAILED\n${message}\n`);
  process.exit(1);
}

let manifest;
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch (error) {
  fail(`Could not read image-manifest.json: ${error.message}`);
}

if (!Array.isArray(manifest.images) || manifest.images.length === 0) {
  fail("image-manifest.json contains no images.");
}

let outputFiles;
try {
  outputFiles = (await readdir(outputDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en"));
} catch (error) {
  fail(`Could not read the output image directory ${outputDirectory}: ${error.message}`);
}

const expected = manifest.images.map((image) => image.filename).sort((a, b) => a.localeCompare(b, "en"));

const missing = expected.filter((filename) => !outputFiles.includes(filename));
const unexpected = outputFiles.filter((filename) => !expected.includes(filename));

if (missing.length > 0) {
  fail(`Missing from build output:\n  ${missing.join("\n  ")}`);
}

if (unexpected.length > 0) {
  fail(
    `Unexpected files in the output directory. Only the supplied originals may live there:\n  ${unexpected.join("\n  ")}`,
  );
}

const rows = [];

for (const image of manifest.images) {
  const filePath = path.join(outputDirectory, image.filename);
  const buffer = await readFile(filePath);
  const hash = createHash("sha256").update(buffer).digest("hex").toUpperCase();

  if (buffer.byteLength !== image.bytes) {
    fail(
      `${image.filename}: byte length changed. Expected ${image.bytes}, received ${buffer.byteLength}.`,
    );
  }

  if (hash !== image.sha256) {
    fail(
      `${image.filename}: SHA-256 changed.\n  expected ${image.sha256}\n  received ${hash}`,
    );
  }

  rows.push({
    file: image.filename,
    bytes: image.bytes,
    hash,
    status: "MATCH",
  });
}

console.log(`Image integrity verified: ${rows.length}/${manifest.count} originals are byte-for-byte identical.`);
console.table(rows.map(({ file, bytes, status }) => ({ file, bytes, status })));
