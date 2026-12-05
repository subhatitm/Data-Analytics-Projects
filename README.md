# Analyst Path — Data Analytics Career Workspace

Analyst Path is a workspace for learners exploring data analytics across industries. Compare roles, find free credentials, build portfolio projects and track your learning and applications.

[Open Analyst Path](https://subhatitm.github.io/Data-Analytics-Projects/)

## Featured logistics case study

[Open the delivery reliability dashboard](https://subhatitm.github.io/Data-Analytics-Projects/logistics/) · [Read the analysis and reproduce the SQL results](logistics/README.md)

An independent analysis of 96,203 delivered Olist orders compares late-delivery volume, risk and severity across Brazilian destinations. Includes an interactive scorecard, data-quality audit and an Excel-ready export.

## What's included

- 18 guided Excel, SQL and Power BI practice steps with saved completion and self assessment.
- A [data analyst skill tree](https://subhatitm.github.io/Data-Analytics-Projects/#roadmap) with 33 lessons across seven subjects. Start with four sales orders, then explore Excel, SQL, statistics, advanced analysis, Power BI and portfolio work. Each lesson includes editable practice and a shareable link.
- A [searchable Excel function library](https://subhatitm.github.io/Data-Analytics-Projects/#roadmap/formulas) with 534 entries from Microsoft's reference. Functions with a live example open an editable browser worksheet. Download the Excel workbook to practise in Excel itself.
- The SQL lessons run editable SQLite queries in a browser worker. Advanced lessons cover duplicate joins, cohort retention, A/B testing and forecast errors. Their calculators use editable sample data.
- A searchable directory of provider-issued free certificates, badges and assessed credentials, with topic, provider and award-type filters and an earned credential shelf.
- Three suggested independent projects plus custom project briefs, deliverables, status and evidence links.
- Official opportunity sources and user-added leads with source, eligibility, fee, deadline and verification checks.
- Application list and board views, status history, follow-ups, notes and CSV export.
- Dated progress entries, learning time, evidence links and next actions.
- 14 career paths covering general analytics, finance, logistics, operations, travel, healthcare, marketing, retail, product, people, public sector, education, energy and sport. Each path includes KPIs, a learning sequence and a portfolio brief you can save.
- Reusable CV summary, STAR, weekly review, project README and eligibility templates.
- Light and Dark themes in the top bar. System follows your device’s appearance by default. Your choice is saved in this browser.
- JSON backup and restore.
- A searchable free-data directory with 64 source entries across 14 subject areas, plus a clearly separate dataset-discovery tool. Filter by subject, file format, access requirements and beginner suitability; export the filtered directory to CSV or turn a source into a project brief.

The app starts without completed learning, earned credentials, job applications or live vacancy claims. Independent projects are labelled as learning work rather than employment or internships.

## GitHub Pages deployment

The repository's `main` branch deploys `dist/` through `.github/workflows/pages.yml`. No paid hosting, dependencies, build step, API key or custom secret is required.

One-time repository setup:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open **Actions → Deploy Analyst Path to GitHub Pages** and run the workflow, or push a change to `main`.

The workflow checks JavaScript syntax and runs the functional checks before uploading and deploying the static files. Its deployment summary returns the live URL. The expected project URL is `https://subhatitm.github.io/Data-Analytics-Projects/` once the deployment succeeds.

## Your records and privacy

GitHub Pages serves Analyst Path and deploys from GitHub Actions. Your tracker records remain in `localStorage` in the browser where you enter them; they are not committed to GitHub or sent to an application server. This is a personal browser workspace, not a shared or cloud-synced database. Anyone using the same browser profile and site can access that browser's records.

To move existing progress between hosting addresses:

1. At the original address, open **Backup & restore → Export full backup**.
2. At the new address, open **Backup & restore → Restore a backup** and choose that JSON file.
3. Restore replaces records on the destination browser. Export any destination records first if you need them.

The previous hosted address forwards to GitHub Pages. If your browser has saved progress there, it offers a backup download before you go to the new address. The forwarding pages are in `hosting/legacy-redirect/` and are deployed separately.

Different site origins have separate browser storage. Keep backups somewhere private; do not commit personal backups, applications, confidential employer data or evidence files to this public repository. An evidence link opens its destination; its access permissions depend on that service.

External learning links have their own account requirements and terms. Free training achievements are distinct from paid professional certification. Government recruitment or exam fees can exist; verify the original notice and use the app's ₹0 filter when needed.

## Local development and checks

The website is plain HTML, CSS and JavaScript. Edit the files in `dist/` directly. A standard local static server can serve that folder.

With Node.js 18 or later:

```sh
node --check dist/theme.js
node --check dist/app.js
node --check dist/data.js
node --check dist/data-sources.js
node --check dist/data-directory.js
node --check dist/career-paths.js
node --check dist/career-explorer.js
node --check dist/credentials.js
node --check dist/credential-directory.js
node tests/check-workspace.cjs
node --test tests/check-theme.cjs
```

The functional suite uses Node with a mocked DOM. It covers record creation/editing, project checklists, application stages, persistence, backup validation, safe rendering and CSV output. It does not verify browser rendering or responsive layout.

## Files

```text
dist/
  index.html
  theme.js
  theme.css
  styles.css
  data.js
  data-sources.js
  data-directory.js
  career-paths.js
  career-explorer.js
  credentials.js
  credential-directory.js
  app.js
tests/
  check-theme.cjs
  check-workspace.cjs
.github/workflows/
  pages.yml
```

The app uses relative asset paths and hash routes, so it can run at the root of a hostname or under the GitHub Pages repository path.

## Free data directory

Open **Free data sources** in the sidebar, or use `#datasets` in the website URL. The 64 entries include open catalogues and useful specific dataset collections; a provider can have more than one entry. Google Dataset Search is listed separately as discovery only because its results are not guaranteed to be free.

The directory covers business/retail, transport/logistics, India/government, economy/finance, general data, population/society, health, food/agriculture, energy, climate/environment, maps/geography, science/education, text/images/audio/video and sports. Each entry includes the provider URL, typical formats, account requirements, a project idea, reuse or free-tier limits, an official evidence link and a checked date. Access notes were checked on 18 November 2026; terms can change.

Free means the stated public downloads or stated free plan can be used without paying for data. It does not promise unrestricted licences, unlimited API requests, free cloud computation, or a free copy of every dataset a catalogue links to. No paid-only providers, credit-card trials or automatic API calls are needed. Use public/ungated records; optional premium services are separate. Small CSV/Excel files are the best starting point on a laptop or mobile hotspot.

Directory filters only affect this view. **Use for a project** prepares an editable independent-project brief; it creates a saved project only after you select **Save project brief**. Existing tracker records, storage keys and backups retain their current format. To maintain the catalogue, edit `dist/data-sources.js` and update the specific source's evidence link and checked date.

## Free credentials and industry paths

Open **Free credentials** with `#resources` and **Career paths** with `#roles`. In `dist/credentials.js`, use the direct course or award URL and the provider's official evidence for award availability and pricing. Include the expected completion or assessment requirement when it matters. Keep open-ended offers in the directory and check both the training and the award fee on each review.

Edit `dist/career-paths.js` to maintain the industry guides. Keep existing IDs stable so saved career preferences continue to work. Saving a portfolio brief from a path creates a copy in My projects.
