# Warranty Tracker

A Home Assistant app for keeping track of the things you buy: where you bought them, when, and how long the warranty lasts.

It runs inside Home Assistant, opens from the sidebar, and keeps your data on your own Home Assistant machine.

> **Status:** early development (v0.1.0). Things may change between versions.

---

## Features

- **Assets.** Record each purchase with its seller, purchase date, warranty length, price and serial number.
- **Warranty status at a glance.** The end date is calculated for you, and each asset gets a coloured badge:
  - 🟢 green: still covered
  - 🟠 orange: expires within 30 days
  - 🔴 red: expired
  - ⚪ grey: no warranty
- **Sellers.** Keep a list of shops and websites, and pick from it when adding an asset.
- **Linked data.** A seller that still has assets can't be deleted, and renaming a seller updates every asset that uses it.
- **Built into Home Assistant.** It opens in the sidebar through Ingress, so there's no separate login and no ports to open.
- **Your data stays home.** Everything is stored in a SQLite database in the app's `/data` folder, which is included in your Home Assistant backups.
- **Light and dark mode**, following your system setting by default.
- **European date format** (DD/MM/YYYY).

---

## Installation

1. In Home Assistant, go to **Settings → Apps → Install app**.
2. Open the **⋮** menu in the top-right corner and choose **Repositories**.
3. Add this repository's URL:

   ```
   https://github.com/svabela5/warranty-tracker
   ```

4. Find **Warranty Tracker** in the app store and click **Install**.
5. Click **Start**, then turn on **Show in sidebar**.
6. Open **Warranties** from the sidebar.

> **Note:** the app is currently built on your device during installation. On a Raspberry Pi this can take 10–20 minutes. Pre-built images are planned.

Supported architectures: `aarch64` (for example Raspberry Pi 4/5) and `amd64` (standard PCs and mini PCs).

---

## Usage

1. **Add your sellers first.** Go to **Sellers → Add seller** and enter a name and, optionally, a website.
2. **Add assets.** Go to **Assets → Add asset**, choose the seller, set the purchase date and enter the warranty length in months.
3. Check the **Status** column to see what's still covered and what's about to expire.

---

## Development

### Tech stack

| Part | Built with |
|---|---|
| Frontend | React, Vite, React Router, Mantine |
| Backend | Node.js, Express |
| Database | SQLite (`better-sqlite3`) |
| Packaging | Docker, Home Assistant app (Ingress) |

### Project structure

```
warranty-tracker/
├── repository.yaml          # Home Assistant app repository definition
├── README.md
└── warranty_tracker/        # the Home Assistant app
    ├── config.yaml          # app configuration (name, version, Ingress, …)
    ├── Dockerfile           # how the app image is built
    ├── src/                 # React frontend
    │   ├── pages/           # Assets and Sellers pages
    │   ├── hooks/           # useAssets, useSellers
    │   ├── data/            # API calls
    │   └── utils/           # date helpers
    └── server/              # Express backend
        ├── index.js         # server entry point
        ├── db.js            # SQLite connection and tables
        └── routes/          # /api/sellers and /api/assets
```

### Requirements

- Node.js 20 or newer
- Docker (optional, for testing the container)

### Running locally

Install dependencies (once):

```bash
cd warranty_tracker
npm install
cd server
npm install
```

Start the backend, from `warranty_tracker/server`:

```bash
npm run dev
```

In a second terminal, start the frontend, from `warranty_tracker`:

```bash
npm run dev
```

Open http://localhost:5173. Vite forwards `/api` requests to the backend on port 8099.

When running locally, the database is created at `warranty_tracker/server/data/warranty.db`.

### Testing the production build

Build the frontend, then let the backend serve it:

```bash
cd warranty_tracker
npm run build
cd server
npm run dev
```

Open http://localhost:8099.

### Testing the container

From `warranty_tracker`:

```bash
docker build -t warranty-tracker .
docker run --rm -p 8099:8099 -v warranty-test-data:/data warranty-tracker
```

Open http://localhost:8099. Remove the test data afterwards with `docker volume rm warranty-test-data`.

### API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/sellers` | List sellers |
| `POST` | `/api/sellers` | Add a seller |
| `PUT` | `/api/sellers/:id` | Update a seller |
| `DELETE` | `/api/sellers/:id` | Delete a seller (refused if it has assets) |
| `GET` | `/api/assets` | List assets |
| `POST` | `/api/assets` | Add an asset |
| `PUT` | `/api/assets/:id` | Update an asset |
| `DELETE` | `/api/assets/:id` | Delete an asset |

---

## Roadmap

- [ ] Search and sort assets (for example, by soonest-expiring warranty)
- [ ] Export and import data as a backup file
- [ ] Pre-built images, for faster installs
- [ ] Receipt and photo attachments

---

## Contributing

Issues and pull requests are welcome.