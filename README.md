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

# Eugene–Springfield Historic Map

**[Launch the Interactive Map](https://dave-mcclurg.github.io/local-history-map/)**

[![Eugene–Springfield Historic Map Preview](preview.png)](https://dave-mcclurg.github.io/local-history-map/)

An interactive local-history map of Eugene, Springfield, and surrounding Lane County landmarks backed by primary-source clippings from *Historic Oregon Newspapers*.
