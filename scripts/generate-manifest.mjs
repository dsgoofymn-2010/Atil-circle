import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const files = (await readdir(root, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.png$/i.test(entry.name))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, "en"));

if (files.length === 0) {
  throw new Error("No PNG originals found in the project root.");
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function readPngSize(buffer) {
  const signature = buffer.subarray(0, 8).toString("hex");
  if (signature !== "89504e470d0a1a0a") {
    throw new Error("Not a PNG file.");
  }

  const chunkType = buffer.subarray(12, 16).toString("ascii");
  if (chunkType !== "IHDR") {
    throw new Error("PNG does not begin with an IHDR chunk.");
  }

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

const images = [];

for (const filename of files) {
  const fullPath = path.join(root, filename);
  const buffer = await readFile(fullPath);
  const { width, height } = readPngSize(buffer);
  const divisor = gcd(width, height);

  images.push({
    filename,
    width,
    height,
    aspectRatio: Number((width / height).toFixed(4)),
    ratio: `${width / divisor}:${height / divisor}`,
    bytes: buffer.byteLength,
    sha256: createHash("sha256").update(buffer).digest("hex").toUpperCase(),
  });
}

const manifest = {
  generatedAt: new Date().toISOString(),
  algorithm: "SHA-256",
  count: images.length,
  images,
};

await writeFile(
  path.join(root, "image-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
  "utf8",
);

console.log(`Wrote image-manifest.json for ${images.length} originals.`);
for (const image of images) {
  console.log(
    `  ${image.filename} | ${image.width}x${image.height} | ${image.ratio} | ${image.bytes} bytes | ${image.sha256}`,
  );
}
