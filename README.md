# Jet Tech Solutions — MRO Platform

**Aircraft maintenance operations platform for Jet Tech Solutions (Pty) Ltd**
SACAA AMO 145-0217 · Hangar 4, Lanseria International Airport (FALA), South Africa

A complete, self-contained MRO (Maintenance, Repair & Overhaul) web application: a client-facing site with live aircraft status tracking, and a full engineering portal — airworthiness directives, MEL deferrals, digital task cards with **dual-inspection e-sign-offs hashed into an immutable SHA-256 ledger**, inventory & tool-calibration control, AOG & procurement desk, hangar bay & labor scheduling, automated logbook generation, and barcode/RFID scanning — **offline-first**, in a single HTML file.

> **Demo PIN for the engineer portal: `2026`**

---

## What's inside

| Area | Modules |
| --- | --- |
| **Client site** | Landing page, aircraft status lookup (enter a registration like `ZS-JTS` → next service due, last inspection + who signed it, open ADs, live visit progress, hash-chained timeline), printable maintenance statement |
| **Airworthiness** | AD & SB register with due-at-hours/date tracking, compliance methods, MEL deferrals with category repair-interval countdowns (A/B/C/D) |
| **Maintenance** | Work orders (hours booked vs estimate, progress from signed task cards), digital task cards (steps, torque callouts, parts consumption), RII dual inspection enforced (inspector ≠ technician, e-signature name-match), hangar floor bay board, bay schedule & labor plan |
| **Supply chain** | Limited-parts counter with cert traceability (FAA 8130-3 / EASA Form 1), receiving log, shelf-life & hazmat alerts, counter issues to work orders, calibrated tooling control (cal dates enforced — expired tools refuse checkout and get quarantined), AOG desk with live time-on-ground clock, RFQ quote comparison & award → PO, core-exchange credit tracking |
| **Records** | Forms vault (signed & hashed), **immutable audit ledger** (SHA-256 hash chain, one-click chain verification, immutability demonstration on a scratch copy, JSON export), automated logbook extracts (print-ready), engineer RFID badge / barcode / part-number scan station |
| **Systems** | Works fully offline (localStorage + service-worker PWA cache on HTTPS deploys), online/offline indicator with demo sync queue, demo data reset & export |

Demo dataset: 6 aircraft on the floor (CJ2+, Grand Caravan, PC-12, King Air, DA42, R66), 5 work orders, 14 task cards, 6 ADs, live AOG ticket at Skukuza (FAKS), realistic SACAA engineer licences and ZAR pricing. **All data is fictional** and for demonstration only — not an official aviation record.

## Architecture (deliberately boring, deliberately unbreakable)

- **One file.** `index.html` — no build step, no server, no database, no dependencies.
- **Offline-first.** All state lives in `localStorage`; a service worker (`sw.js`) caches the shell on HTTPS deploys. A dead WiFi zone never blocks a task card.
- **Trust through math, not promises.** Every operational event is a block: `SHA-256(index | time | actor | action | ref | details | previous-hash)`. The Verify button recomputes the entire chain in-browser; the "Demonstrate immutability" button alters a scratch copy and shows the chain breaking.
- **Compliance by construction.** RII tasks cannot be released without two signatures from two different licence holders; expired calibration refuses checkout; stores cannot go negative; every refusal is itself logged.

## Run it locally

```bash
# nothing to install — just open it
open index.html          # macOS
xdg-open index.html      # Linux
# or serve it
python3 -m http.server 8080
```

Sign in to the engineer portal with PIN **2026**. The public site needs no login.

## Deploy to GitHub (SSH)

**Live: [github.com/JacobSeatlholo/jettech-solutions](https://github.com/JacobSeatlholo/jettech-solutions)** — branch `main`, pushed with the generated ed25519 deploy key (`jettech_ed25519`, see the deploy kit).

To push further updates from your own machine:

```bash
# 1. The deploy key is already registered on the repo (GitHub → Settings → Deploy keys).
#    Keep jettech_ed25519 somewhere safe (chmod 600) and point SSH at it:
cat >> ~/.ssh/config << 'EOF'
Host github-jts
  HostName github.com
  User git
  IdentityFile /path/to/jettech_ed25519
  IdentitiesOnly yes
EOF

# 2. Clone and push
git clone git@github-jts:JacobSeatlholo/jettech-solutions.git
cd jettech-solutions
# ...edit, commit...
git push
```

## Deploy to Vercel

**Option A — dashboard:** push the repo to GitHub (above), then [vercel.com/new](https://vercel.com/new) → import the repo → Deploy. Static output, zero config (`vercel.json` is included).

**Option B — CLI:**

```bash
npm i -g vercel
vercel           # from this folder
vercel --prod
```

After deploying over HTTPS the app installs as a PWA (service worker + web manifest) and works offline.

## Repo layout

```
index.html            the entire application (self-contained)
sw.js                 service worker — offline cache
manifest.webmanifest  PWA manifest
assets/logo.svg       brand crest (also inlined in index.html)
assets/icon.svg       app icon
vercel.json           static deploy config + security headers
```

---
© 2026 Jet Tech Solutions (Pty) Ltd — demo build. Aircraft, persons, suppliers, certificates and records are fictional.
