const fs = require("fs");
const path = require("path");

// Map slug -> Google Spreadsheet ID (from each sheet's URL: /d/<ID>/edit)
const SHEETS = {
  springfield: "1Of-K-vXNPOTEGZN99jmQAOwOScXZ6Ur3UXA7-vTEoYg",
  eugene: "1wHdEMzlney1T39f-IiQh8xDaAPaOsBcZL1d0uBwc9EI",
  "lane-county-bridges": "1om1OUqRR3mPjYt1qohOdkoR8zkkvHmkYVHaOPhReDU0",
  washburne: "1vo1Jad6EvxoeYyPVgjvI28hq4WgKQAJ9Ge66F_ZwFts"
};

const TABS = [
  { sheetName: "Meta", fileName: "meta.csv" },
  { sheetName: "Markers", fileName: "markers.csv" },
  { sheetName: "Facts", fileName: "facts.csv" }
];

async function exportAll() {
  for (const [slug, sheetId] of Object.entries(SHEETS)) {
    const outDir = path.join(__dirname, "maps", slug);
    fs.mkdirSync(outDir, { recursive: true });

    for (const tab of TABS) {
      const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab.sheetName)}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${slug} / ${tab.sheetName}: HTTP ${res.status}`);
      }
      const csv = await res.text();
      if (csv.trimStart().startsWith("<!DOCTYPE html")) {
        throw new Error(`Sheet "${slug}" returned HTML instead of CSV — check that "Anyone with the link" sharing is enabled.`);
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
