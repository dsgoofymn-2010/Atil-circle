import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const baseUrl = (process.argv[2] ?? "http://localhost:4173").replace(/\/+$/, "");

function fail(message) {
  console.error(`\nSERVED IMAGE INTEGRITY FAILED\n${message}\n`);
  process.exit(1);
}

let manifest;
try {
  manifest = JSON.parse(await readFile(path.join(root, "image-manifest.json"), "utf8"));
} catch (error) {
  fail(`Could not read image-manifest.json: ${error.message}`);
}

const rows = [];

for (const image of manifest.images) {
  const url = `${baseUrl}/assets/originals/${encodeURIComponent(image.filename)}`;
  let response;

  try {
    response = await fetch(url, { cache: "no-store" });
  } catch (error) {
    fail(`Could not fetch ${url}: ${error.message}`);
  }

  if (!response.ok) {
    fail(`${url} returned HTTP ${response.status}.`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const hash = createHash("sha256").update(buffer).digest("hex").toUpperCase();

  if (buffer.byteLength !== image.bytes) {
    fail(`${image.filename}: served byte length is ${buffer.byteLength}, expected ${image.bytes}.`);
  }

  if (hash !== image.sha256) {
    fail(
      `${image.filename}: served SHA-256 changed.\n  expected ${image.sha256}\n  received ${hash}`,
    );
  }

  rows.push({
    file: image.filename,
    bytes: image.bytes,
    cacheControl: response.headers.get("cache-control") ?? "(not set by preview server)",
    status: "MATCH",
  });
}

console.log(`Served bytes verified against the manifest: ${rows.length}/${manifest.count} matches.`);
console.table(rows.map(({ file, bytes, status }) => ({ file, bytes, status })));
