#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "..", "data", "2027");

function loadCountry(cc) {
  const filePath = path.join(dataDir, `${cc.toLowerCase()}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Unknown country code: ${cc}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const c1 = process.argv[2] || "US";
const c2 = process.argv[3] || "CN";
const d1 = loadCountry(c1);
const d2 = loadCountry(c2);

const map1 = new Map(d1.holidays.map((h) => [h.date, h.name]));
const map2 = new Map(d2.holidays.map((h) => [h.date, h.name]));
const overlap = [...map1.keys()].filter((dt) => map2.has(dt)).sort();

console.log(`${d1.code} (${map1.size} holidays) vs ${d2.code} (${map2.size} holidays)`);
console.log(`Shared dates (${overlap.length}):`);
for (const dt of overlap) {
  console.log(`  ${dt}: ${map1.get(dt)} / ${map2.get(dt)}`);
}
