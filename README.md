# Local History Maps

An interactive, data-driven local history map archive built with **Leaflet.js** and plain CSV files (`meta.csv`, `markers.csv`, and `facts.csv`). A landing page (`index.html`) lets visitors choose a map dataset—starting with **Springfield**, **Eugene**, and **Lane County Bridges**—and opens `leaflet.html?map=<slug>`, connecting physical landmarks to namesake origins, historical milestones, archival photographs, and primary-source newspaper clippings from the University of Oregon's *Historic Oregon Newspapers* archive.

## Interactive Map

* **Live Web Map (GitHub Pages):** [Open Local History Maps](https://dave-mcclurg.github.io/local-history-map/)
* **Local Server (after running `node server.js`):** [Open Local Map](http://127.0.0.1:3000/index.html)

---

## Repository Structure

```text
local-history-map/
├── index.html                    # Landing page listing available maps (via maps/manifest.json)
├── leaflet.html                  # Interactive Leaflet map viewer driven by ?map=<slug>
├── export-sheets.js              # Exports Meta, Markers, and Facts tabs from Google Sheets to CSVs
├── server.js                     # Zero-dependency local Node.js static server for local previewing
├── maps/
│   ├── manifest.json             # Optional manifest defining available map cards on index.html
│   ├── springfield/
│   │   ├── meta.csv
│   │   ├── markers.csv
│   │   └── facts.csv
│   ├── eugene/
│   │   ├── meta.csv
│   │   ├── markers.csv
│   │   └── facts.csv
│   └── lane-county-bridges/
│       ├── meta.csv
│       ├── markers.csv
│       └── facts.csv
└── README.md                     # Project documentation and contributor workflow