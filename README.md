# local-history-map
Fun facts about local history on a map.

## Repository Files

* `index.html` — Lightweight, single-file Leaflet.js interactive map viewer that dynamically fetches and parses `markers.csv` and `facts.csv` at runtime (no hardcoded data inside the HTML).
* `markers.csv` — Landmark pin records (`Marker Name`, `Category`, `Latitude`, `Longitude`, `Namesake / Origin`, `Summary / Highlights`, image links).
* `facts.csv` — Linked historical entries and primary-source quotes (`Marker Name`, `Year / Date`, `Fact Title`, `Fact / Blurb`, `Newspaper Clipping Quote`, `Source Citation & Link`, image links).
* `preview.png` — Screenshot preview of the interactive map.
* `LICENSE` — MIT License covering the map code and repository structure.

## Content & Data Management

Rather than running a heavy external headless CMS, this project uses a lightweight spreadsheet-and-notebook workflow as its content source of truth, backed directly by the CSV files in this repository:

* **Master Editing Store (Google Sheets):** Active editing happens in a master `Eugene-Springfield Historic Map` Google Sheet with two tabs (`Markers` and `Facts`), keeping day-to-day research and coordinate updates fast and structured.
* **Live CSV Data Layer (`markers.csv` & `facts.csv`):** Clean CSV exports of both tabs are committed directly to this repository. Because `index.html` fetches `markers.csv` and `facts.csv` directly on page load, updating either CSV in GitHub automatically updates the live map without touching the HTML code.
* **Archival Research & Synthesis (Notebook):** Raw newspaper OCR text, notes, and reference material are organized in a dedicated research notebook to clean up garbled text, verify dates/details, and draft structured entries[cite: 16].
* **Primary Sources:** Historical facts and verbatim quotes are drawn from digitized local publications (such as the University of Oregon's *Historic Oregon Newspapers* archive) alongside local history collections and reference sources[cite: 16].
* **Hosting & Local Preview:** Served statically via GitHub Pages and/or Netlify. Because browsers restrict `fetch()` requests over local `file://` URLs, local previews should be run via a simple static HTTP server (e.g., `python3 -m http.server 8000`) from the repository root.

### Contributing Data or Fixes
* **Propose a new landmark or clipping:** Open a GitHub **Issue** or submit a **Pull Request** updating `markers.csv` and/or `facts.csv` with the landmark name, coordinates, summary, and primary-source citation.
* **Report a coordinate or text fix:** Open an **Issue** noting the `Marker Name`, the corrected value, and the supporting source.

## Updating the Map Data (Google Sheets → CSV)

The master `Eugene-Springfield Historic Map` Google Sheet has two tabs (`Markers` and `Facts`)[cite: 3]. Because Google Sheets exports one tab at a time to CSV, follow these steps whenever you add or edit landmarks or clippings:

1. **Export `markers.csv`:**
   * Open the `Eugene-Springfield Historic Map` Google Sheet and click the **`Markers`** tab at the bottom.
   * Click **File → Download → Comma Separated Values (.csv)**.
   * Rename the downloaded file to **`markers.csv`** (all lowercase).

2. **Export `facts.csv`:**
   * Click the **`Facts`** tab at the bottom of the same spreadsheet.
   * Click **File → Download → Comma Separated Values (.csv)**.
   * Rename the downloaded file to **`facts.csv`** (all lowercase).

3. **Upload to GitHub (or Netlify):**
   * In this repository's **`<> Code`** tab, click **Add file → Upload files**.
   * Drag both `markers.csv` and `facts.csv` into the upload box (this automatically replaces the previous versions) and click **Commit changes**.
   * GitHub Pages and Netlify will immediately serve the updated CSVs to `index.html`—no HTML edits required.

### CSV Schema Rules
* **Keep exact header names:** `index.html` matches columns by exact header name (such as `Marker Name`, `Category`, `Latitude`, `Longitude`, `Year / Date`, `Fact Title`, `Fact / Blurb`, `Newspaper Clipping Quote`, and `Source Citation & Link`). Avoid renaming column headers in the Google Sheet.
* **Match `Marker Name` across tabs:** Every row in `facts.csv` links to its pin by matching the exact **`Marker Name`** string from `markers.csv`.
  
# Eugene–Springfield Historic Map

**[Launch the Interactive Map](https://dave-mcclurg.github.io/local-history-map/)**

[![Eugene–Springfield Historic Map Preview](preview.png)](https://dave-mcclurg.github.io/local-history-map/)

An interactive local-history map of Eugene, Springfield, and surrounding Lane County landmarks backed by primary-source clippings from *Historic Oregon Newspapers*.
