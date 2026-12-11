# local-history-map

Interactive local-history maps backed by primary-source clippings from *Historic Oregon Newspapers* and local archival collections.

**[Launch the Interactive Map](https://dave-mcclurg.github.io/local-history-map/)**

[![Eugene–Springfield Historic Map Preview](preview.png)](https://dave-mcclurg.github.io/local-history-map/)

---

## Repository Structure

* **`index.html`** — Landing page that fetches `maps/manifest.json` and renders cards for each available map dataset.
* **`leaflet.html`** — Lightweight, zero-dependency Leaflet.js interactive map viewer that loads `maps/<slug>/meta.csv`, `markers.csv`, and `facts.csv` via the `?map=<slug>` query parameter (defaults to `springfield`).
* **`maps/manifest.json`** — Registry of available map slugs, titles, and descriptions displayed on `index.html`.
* **`maps/<slug>/`** — Per-map CSV datasets (`springfield`, `eugene`, `lane-county-bridges`, `washburne`), each containing:
  * **`meta.csv`** — Key/value map configuration (`title`, `subtitle`, `centerLat`, `centerLng`, `zoom`, UI labels, and `color:<Category>` hex colors).
  * **`markers.csv`** — Landmark pin records (`Marker Name`, `Category`, `Latitude`, `Longitude`, `Namesake / Origin`, `Summary / Highlights`, `Image URL`, `Original Image Source URL`).
  * **`facts.csv`** — Linked chronological entries and primary-source quotes (`Marker Name`, `Year / Date`, `Fact Title`, `Fact / Blurb`, `Newspaper Clipping Quote`, `Source Citation & Link`, `Image URL`, `Original Image Source URL`).
* **`images/<slug>/`** — Local archival photographs and newspaper clippings organized by map slug (e.g., `images/springfield/`, `images/eugene/`, `images/lane-county-bridges/`).
* **`export-sheets.js`** — Node.js utility script to export the `Meta`, `Markers`, and `Facts` tabs from each public Google Sheet into `maps/<slug>/`.
* **`server.js`** — Lightweight local static HTTP server (`node server.js`) for previewing the site locally without `file://` CORS restrictions.
* **`preview.png`** — Screenshot preview of the interactive map.
* **`LICENSE`** — MIT License covering the map code and repository structure.

---

## Local Preview

Browsers block `fetch()` requests over local `file://` URLs. Run the included local server from the repository root:

```bash
node server.js
```

Then open `http://127.0.0.1:3000/` in your browser (or open a specific map directly via `http://127.0.0.1:3000/leaflet.html?map=springfield`).

---

## Content & Data Workflow

Rather than running a heavy external CMS, this project uses a spreadsheet-and-notebook workflow backed directly by the CSV files and local images in this repository:

* **Master Editing Store (Google Sheets):** Each map dataset has its own Google Sheet (`springfield`, `eugene`, `lane-county-bridges`, `washburne`) with three tabs: `Meta`, `Markers`, and `Facts`.
* **Archival Research & Synthesis (Notebook):** Raw newspaper OCR text, notes, and reference material are organized in a dedicated research notebook to clean up garbled OCR, verify dates and coordinates, and draft structured entries.
* **Primary Sources:** Historical facts and verbatim quotes are drawn from digitized local publications (such as the University of Oregon's *Historic Oregon Newspapers* archive) alongside local museum and historical society collections.
* **Static Hosting:** Deployed directly from GitHub Pages with no build step or database required.

---

## Updating Map Data (Google Sheets → CSV)

### Option A: Automated Export (`export-sheets.js`)

After editing any of the Google Sheets (`Meta`, `Markers`, or `Facts` tabs), run the export script from the repository root to refresh all CSV files in `maps/<slug>/`:

```bash
node export-sheets.js
```

Commit and push the updated CSVs (and any new files in `images/<slug>/`) to GitHub.

### Option B: Manual CSV Export

1. Open the target map's Google Sheet (`springfield`, `eugene`, `lane-county-bridges`, or `washburne`).
2. For each tab (**`Meta`**, **`Markers`**, **`Facts`**), click **File → Download → Comma Separated Values (.csv)**.
3. Rename the downloaded files to **`meta.csv`**, **`markers.csv`**, and **`facts.csv`** (all lowercase) inside the matching **`maps/<slug>/`** folder.
4. Commit and push the updated files to GitHub.

### Adding a New Map Dataset

1. Create a new folder `maps/<new-slug>/` with `meta.csv`, `markers.csv`, and `facts.csv` (and an optional `images/<new-slug>/` folder for photos).
2. Add an entry for `<new-slug>` to `maps/manifest.json` so it appears automatically on `index.html`.
3. Add the spreadsheet ID to `export-sheets.js` if using automated exports.

---

## CSV & Image Schema Rules

* **Keep exact header names:** `leaflet.html` matches columns by exact header name (`Marker Name`, `Category`, `Latitude`, `Longitude`, `Namesake / Origin`, `Summary / Highlights`, `Image URL`, `Original Image Source URL`, `Year / Date`, `Fact Title`, `Fact / Blurb`, `Newspaper Clipping Quote`, and `Source Citation & Link`).
* **Match `Marker Name` across tabs:** Every row in `facts.csv` links to its map pin by matching the exact `Marker Name` string from `markers.csv`.
* **Local image paths:** Place image files inside `images/<slug>/` using lowercase, hyphenated filenames (e.g., `kelly-butte-1950-water-tower-dotson.jpg`) and enter just the filename in the **`Image URL`** column. `leaflet.html` automatically resolves plain filenames to `images/<slug>/<filename>` (while also supporting full `https://...` URLs).

---

## Contributing Data or Fixes

* **Propose a new landmark or clipping:** Open a GitHub **Issue** or submit a **Pull Request** updating the relevant `maps/<slug>/markers.csv` and/or `facts.csv` with the landmark name, coordinates, summary, and primary-source citation.
* **Report a coordinate or text fix:** Open an **Issue** noting the map slug, `Marker Name`, the corrected value, and the supporting source.

----
## Preview Screenshot

[![Eugene–Springfield Historic Map Preview](preview.png)](https://dave-mcclurg.github.io/local-history-map/)

## License

This project is licensed under the **MIT License**—see the `LICENSE` file for details. The MIT License applies to the map code and repository structure; historical text, archival photographs, and newspaper clippings remain subject to their respective archival and source terms.
