# Local History Maps

An interactive, data-driven local history map collection built with **Leaflet.js** and plain CSV files (`meta.csv`, `markers.csv`, and `facts.csv`). Each map pin connects physical landmarks to namesake origins, historical milestones, archival photographs, and primary-source newspaper clippings from the University of Oregon's *Historic Oregon Newspapers* archive.

## Interactive Map

* **Live Web Map (GitHub Pages):** [Open Interactive Map](https://dave-mcclurg.github.io/local-history-map/)
* **Local Server (after running `node server.js`):** [Open Local Map](http://127.0.0.1:3000/index.html)

---

## Repository Structure

```text
local-history-map/
├── index.html              # Map selector landing page (reads maps/manifest.json)
├── leaflet.html            # Single-file data-driven Leaflet web map viewer
├── export-sheets.js        # Zero-dependency script to export Google Sheets tabs to CSVs
├── server.js               # Zero-dependency local Node.js static server for local previewing
├── preview.png             # Screenshot preview of the interactive map
├── LICENSE                 # MIT License covering the map code and repository structure
├── README.md               # Project documentation and contributor workflow
├── maps/
│   ├── manifest.json       # List of available map slugs, titles, and descriptions
│   ├── springfield/
│   │   ├── meta.csv        # Map settings, UI labels, default view, and pin colors
│   │   ├── markers.csv     # Landmark coordinates, categories, summaries, and primary images
│   │   └── facts.csv       # Linked historical events, quotes, and newspaper citations
│   ├── eugene/
│   │   ├── meta.csv
│   │   ├── markers.csv
│   │   └── facts.csv
│   ├── lane-county-bridges/
│   │   ├── meta.csv
│   │   ├── markers.csv
│   │   └── facts.csv
│   └── washburne/
│       ├── meta.csv
│       ├── markers.csv
│       └── facts.csv
└── images/
    ├── springfield/        # Local archival photos for Springfield
    ├── eugene/             # Local archival photos for Eugene
    └── lane-county-bridges/# Local archival photos for Lane County Bridges
```

---

## Running Locally (Zero Dependencies)

Because browsers block `fetch()` requests to local CSV files over the `file://` protocol, run the included lightweight Node.js server from the project directory:

```bash
cd local-history-map
node server.js
```

Then open in your browser:

* **Map Directory (`index.html`):** `http://127.0.0.1:3000/index.html`
* **Direct Map (`?map=`):** `http://127.0.0.1:3000/leaflet.html?map=springfield`

*(Optional: Set a custom port with `PORT=8080 node server.js`.)*

---

## Single URL Parameter: `?map=`

`leaflet.html` uses **`?map=`** as its sole URL parameter (defaulting to `springfield` when omitted). Given `<slug>`, it automatically loads `maps/<slug>/meta.csv`, `maps/<slug>/markers.csv`, and `maps/<slug>/facts.csv`, and resolves relative image filenames to `images/<slug>/<filename>`.

To spin up a new regional map using the exact same `leaflet.html`, add a `maps/<new-slug>/` folder with `meta.csv`, `markers.csv`, and `facts.csv`, register it in `maps/manifest.json`, and open:

```text
http://127.0.0.1:3000/leaflet.html?map=<new-slug>
```

---

## CSV Data Schemas

### 1. `meta.csv` (Map Settings, UI Copy & Category Colors)

A two-column (`Key,Value`) CSV that configures each map:

| Key | Example Value | Description |
| --- | --- | --- |
| `title` | `Springfield Historic Map` | Browser tab and header title. |
| `subtitle` | `Interactive Local History Archive...` | Header subtitle text. |
| `centerLat` | `44.045` | Initial fallback map center latitude. |
| `centerLng` | `-123.022` | Initial fallback map center longitude. |
| `zoom` | `13` | Initial fallback map zoom level. |
| `color:<Category>` | `color:Butte / Peak,#8b3a2b` | Hex color for pins in `<Category>`. Unlisted categories auto-assign from a built-in palette. |

Additional customizable UI text keys in `meta.csv`: `overviewEyebrow`, `overviewHeading`, `overviewDescription`, `allCategoriesLabel`, `searchPlaceholder`, `resetLabel`, `backLabel`, `namesakeLabel`, `summaryLabel`, `imageLinkLabel`, `factsSectionLabel`, `noFactsText`, `sourceLabel`, `singularRecordLabel`, `pluralRecordLabel`, `inspectHintLabel`, `showingLabel`, `itemsLabel`.

### 2. `markers.csv` (One Row per Map Pin)

| Column | Required | Description |
| --- | --- | --- |
| `Marker Name` | Yes | Unique name of the landmark (links `markers.csv` to `facts.csv`). |
| `Category` | Yes | Classification used for filtering and pin color-coding (e.g., `Butte / Peak`). |
| `Latitude` | Yes | Decimal latitude (e.g., `44.0534`). |
| `Longitude` | Yes | Decimal longitude (e.g., `-123.0310`). |
| `Namesake / Origin` | Recommended | Person, event, or feature the landmark was named after, plus era. |
| `Summary / Highlights` | Recommended | Overview of the site's historical significance. |
| `Image URL` | Optional | Filename in `images/<map>/` (e.g., `kelly-butte-1909.png`) or full HTTPS URL. |
| `Original Image Source URL` | Optional | Archival source link for the primary photograph. |

### 3. `facts.csv` (Multiple Historical Clippings per Landmark)

| Column | Required | Description |
| --- | --- | --- |
| `Marker Name` | Yes | Must match `Marker Name` in `markers.csv` exactly. |
| `Year / Date` | Recommended | Year or full date of the historical event or newspaper issue. |
| `Fact Title` | Yes | Short headline for the historical event or clipping card. |
| `Fact / Blurb` | Recommended | Concise summary of the event or historical context. |
| `Newspaper Clipping Quote` | Optional | Verbatim excerpt from *Historic Oregon Newspapers* or another primary source. |
| `Source Citation & Link` | Optional | Newspaper title, date, page number, and direct archive URL. |
| `Image URL` | Optional | Optional filename in `images/<map>/` or full HTTPS URL specific to this fact card. |

---

## Content & Data Management

Rather than running a heavy external headless CMS, this project uses a lightweight spreadsheet-and-notebook workflow as its content source of truth, backed directly by the CSV files in this repository:

* **Master Editing Store (Google Sheets):** Active editing happens in per-map Google Sheets (`springfield`, `eugene`, `lane-county-bridges`, `washburne`) with tabs (`Meta`, `Markers`, and `Facts`), keeping day-to-day research and coordinate updates fast and structured.
* **Live CSV Data Layer (`maps/<map>/meta.csv`, `markers.csv`, & `facts.csv`):** Clean CSV exports of the tabs are committed directly to this repository. Because `leaflet.html` fetches the CSVs on page load, updating the CSVs in GitHub automatically updates the live map without touching the HTML code.
* **Local Image Assets (`images/<map>/`):** Archival photos and newspaper clippings are stored locally per map and referenced by filename in the `Image URL` column.
* **Archival Research & Synthesis (Notebook):** Raw newspaper OCR text, notes, and reference material are organized in a dedicated research notebook to clean up garbled text, verify dates/details, and draft structured entries.
* **Primary Sources:** Historical facts and verbatim quotes are drawn from digitized local publications (such as the University of Oregon's *Historic Oregon Newspapers* archive) alongside local history collections and reference sources.
* **Hosting:** Served statically via GitHub Pages.

---

## Collaborator & Google Sheets Workflow

1. **Edit in Google Sheets:** Maintain tabs named **Meta**, **Markers**, and **Facts** in each map's spreadsheet.
2. **Export CSVs:** Run `node export-sheets.js` from the repository root to automatically download all tabs into `maps/<map>/meta.csv`, `markers.csv`, and `facts.csv` (or download manually via **File → Download → Comma Separated Values (.csv)**).
3. **Preview Locally:** Run `node server.js` and verify changes at `http://127.0.0.1:3000/index.html`.
4. **Publish:** Commit and push updated CSVs and images to the `main` branch; GitHub Pages serves the updated data automatically.

---

## Contributing Data or Fixes

* **Propose a new landmark or clipping:** Open a GitHub **Issue** or submit a **Pull Request** updating `maps/<map>/markers.csv` and/or `facts.csv` with the landmark name, coordinates, summary, and primary-source citation.
* **Report a coordinate or text fix:** Open an **Issue** noting the `Marker Name`, the corrected value, and the supporting source.

---

## Preview Screenshot

[![Eugene–Springfield Historic Map Preview](preview.png)](https://dave-mcclurg.github.io/local-history-map/)

## License

This project is licensed under the **MIT License**—see the `LICENSE` file for details. The MIT License applies to the map code and repository structure; historical text, archival photographs, and newspaper clippings remain subject to their respective archival and source terms.