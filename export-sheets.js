const fs = require("fs");
const path = require("path");

const MANIFEST_PATH = path.join(__dirname, "maps", "manifest.json");
const FALLBACK_SHEETS = {
  springfield: "1Of-K-vXNPOTEGZN99jmQAOwOScXZ6Ur3UXA7-vTEoYg",
  "springfield-parks": "1DbU5ohlGZENGnraltIuCRqcn60-3_woMOYhAFfETTyQ",
  eugene: "1wHdEMzlney1T39f-IiQh8xDaAPaOsBcZL1d0uBwc9EI",
  "lane-county-bridges": "1om1OUqRR3mPjYt1qohOdkoR8zkkvHmkYVHaOPhReDU0",
  washburne: "1vo1Jad6EvxoeYyPVgjvI28hq4WgKQAJ9Ge66F_ZwFts"
};

const TABS = [
  { sheetName: "Meta", fileName: "meta.csv" },
  { sheetName: "Markers", fileName: "markers.csv" },
  { sheetName: "Facts", fileName: "facts.csv" }
];

function extractSheetId(entry) {
  if (!entry || typeof entry !== "object") return "";
  const direct = String(entry.sheetId || entry.spreadsheetId || "").trim();
  if (direct) return direct;
  const rawUrl = String(entry.sheetUrl || entry.spreadsheetUrl || "").trim();
  if (rawUrl) {
    const match = rawUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (match) return match[1];
  }
  return "";
}

function loadTargetsFromManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error(`Manifest not found at ${MANIFEST_PATH}`);
  }

  const raw = fs.readFileSync(MANIFEST_PATH, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("maps/manifest.json must contain a non-empty array of map entries.");
  }

  return parsed.map((entry, idx) => {
    const slug = String(entry.slug || "").trim();
    if (!slug) {
      throw new Error(`Manifest entry at index ${idx} is missing a "slug".`);
    }
    const sheetId = extractSheetId(entry) || FALLBACK_SHEETS[slug] || "";
    if (!sheetId) {
      throw new Error(
        `No Google Spreadsheet ID found for "${slug}" in maps/manifest.json or FALLBACK_SHEETS.`
      );
    }
    return { slug, sheetId };
  });
}

async function exportAll() {
  const targets = loadTargetsFromManifest();

  for (const { slug, sheetId } of targets) {
    const outDir = path.join(__dirname, "maps", slug);
    fs.mkdirSync(outDir, { recursive: true });

    for (const tab of TABS) {
      const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab.sheetName)}&headers=1`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${slug} / ${tab.sheetName}: HTTP ${res.status}`);
      }
      const csv = await res.text();
      if (csv.trimStart().startsWith("<!DOCTYPE html")) {
        throw new Error(
          `Sheet "${slug}" returned HTML instead of CSV — check that "Anyone with the link" sharing is enabled.`
        );
      }
      const outPath = path.join(outDir, tab.fileName);
      fs.writeFileSync(outPath, csv, "utf8");
      console.log(`Saved ${path.relative(__dirname, outPath)}`);
    }
  }

  console.log("\nAll CSVs exported! Run `git status` or `git-cola` to review and push.");
}

exportAll().catch(err => {
  console.error("Export error:", err.message);
  process.exit(1);
});
