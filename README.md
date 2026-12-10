# Eugene–Springfield Historic Map

An interactive, data-driven local history map built with **Leaflet.js** and plain CSV files (`meta.csv`, `markers.csv`, and `facts.csv`). Each map pin connects physical landmarks across the Eugene–Springfield area to namesake origins, historical milestones, archival photographs, and primary-source newspaper clippings from the University of Oregon's *Historic Oregon Newspapers* archive.

## Interactive Map

* **Live Web Map (GitHub Pages):** [Open Interactive Map](https://dave-mcclurg.github.io/local-history-map/)
* **Local Server (after running `node server.js`):** [Open Local Map](http://127.0.0.1:3000/index.html)

---

## Repository Structure

```text
local-history-map/
├── index.html      # Single-file data-driven Leaflet web map
├── meta.csv        # Dataset manifest (markers/facts paths), UI labels, map view, and pin colors
├── markers.csv     # Landmark coordinates, categories, summaries, and primary images
├── facts.csv       # Linked historical events, quotes, and newspaper citations
├── server.js       # Zero-dependency local Node.js static server for local previewing
└── README.md       # Project documentation and contributor workflow
```

---

## Running Locally (Zero Dependencies)

Because browsers block `fetch()` requests to local CSV files over the `file://` protocol, run the included lightweight Node.js server from the project directory:

```bash
cd local-history-map
node server.js
```

Then open in your browser:

* **Default dataset (`meta.csv`):** `http://127.0.0.1:3000/index.html`
* **Alternate dataset (`?meta=`):** `http://127.0.0.1:3000/index.html?meta=coos_bay_meta.csv`

*(Optional: Set a custom port with `PORT=8080 node server.js`.)*

---

## Single URL Parameter: `?meta=`

`index.html` uses **`?meta=`** as its sole URL parameter (defaulting to `meta.csv` when omitted). Everything else—including which `markers` and `facts` CSV files to load, the page title, subtitle, default map center/zoom, UI labels, and category pin colors—is read directly from that meta file.

To spin up a completely different regional map using the exact same `index.html`, create a new meta file (for example, `coos_bay_meta.csv`) pointing to its own `markers` and `facts` CSVs and open:

```text
http://127.0.0.1:3000/index.html?meta=coos_bay_meta.csv
```

---

## CSV Data Schemas

### 1. `meta.csv` (Manifest, UI Copy & Category Colors)

A two-column (`Key,Value`) CSV that acts as the single entry point for the map:

| Key | Example Value | Description |
| :--- | :--- | :--- |
| `markers` | `markers.csv` | Relative path or HTTPS URL to the landmarks CSV. |
| `facts` | `facts.csv` | Relative path or HTTPS URL to the linked facts/clippings CSV. |
| `title` | `Eugene–Springfield Historic Map` | Browser tab and header title. |
| `subtitle` | `Interactive Local History Archive...` | Header subtitle text. |
| `centerLat` | `44.042` | Initial fallback map center latitude. |
| `centerLng` | `-123.045` | Initial fallback map center longitude. |
| `zoom` | `12` | Initial fallback map zoom level. |
| `color:<Category>` | `color:Butte / Peak,#8b3a2b` | Hex color for pins in `<Category>`. Unlisted categories auto-assign from a built-in palette. |

Additional customizable UI text keys in `meta.csv`: `overviewEyebrow`, `overviewHeading`, `overviewDescription`, `allCategoriesLabel`, `searchPlaceholder`, `resetLabel`, `backLabel`, `namesakeLabel`, `summaryLabel`, `imageLinkLabel`, `factsSectionLabel`, `noFactsText`, `sourceLabel`, `singularRecordLabel`, `pluralRecordLabel`, `inspectHintLabel`, `showingLabel`, `itemsLabel`.

### 2. `markers.csv` (One Row per Map Pin)

| Column | Required | Description |
| :--- | :--- | :--- |
| `Marker Name` | Yes | Unique name of the landmark (links `markers.csv` to `facts.csv`). |
| `Category` | Yes | Classification used for filtering and pin color-coding (e.g., `Butte / Peak`). |
| `Latitude` | Yes | Decimal latitude (e.g., `44.0531`). |
| `Longitude` | Yes | Decimal longitude (e.g., `-123.0339`). |
| `Namesake / Origin` | Recommended | Person, event, or feature the landmark was named after, plus era. |
| `Summary / Highlights` | Recommended | Overview of the site's historical significance. |
| `Drive Image URL` | Optional | Direct HTTPS URL to the primary photograph displayed at the top of the card. |
| `Original Image Source URL` | Optional | Archival source link for the primary photograph. |

### 3. `facts.csv` (Multiple Historical Clippings per Landmark)

| Column | Required | Description |
| :--- | :--- | :--- |
| `Marker Name` | Yes | Must match `Marker Name` in `markers.csv` exactly. |
| `Year / Date` | Recommended | Year or full date of the historical event or newspaper issue. |
| `Fact Title` | Yes | Short headline for the historical event or clipping card. |
| `Fact / Blurb` | Recommended | Concise summary of the event or historical context. |
| `Newspaper Clipping Quote` | Optional | Verbatim excerpt from *Historic Oregon Newspapers* or another primary source. |
| `Source Citation & Link` | Optional | Newspaper title, date, page number, and direct archive URL. |
| `Drive Image URL` | Optional | Optional photograph or newspaper scan specific to this fact card. |

---

## Collaborator & Google Sheets Workflow

1. **Edit in Google Sheets:** Maintain tabs named **`Meta`**, **`Markers`**, and **`Facts`** in the master spreadsheet.
2. **Export CSVs:** Download each tab via **File → Download → Comma Separated Values (.csv)** and save them in the repository root as lowercase `meta.csv`, `markers.csv`, and `facts.csv`.
3. **Preview Locally:** Run `node server.js` and verify changes at `http://127.0.0.1:3000/index.html`.
4. **Publish:** Commit and push updated CSVs to the `main` branch; GitHub Pages serves the updated data automatically.

---

## Preview Screenshot

<!-- Save a screenshot (for example, `screenshot.png`) in the repository root and uncomment the line below: -->
<!-- ![Eugene–Springfield Historic Map Preview](screenshot.png) -->
