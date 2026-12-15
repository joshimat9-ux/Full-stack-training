# Project Dashboard

A React + Vite project dashboard based on the supplied Day 4 design.

## Features

- Shared `Header`, `Sidebar`, `SummaryCard`, and `ProjectTable` components
- Three sample projects rendered from an array
- Project, active, and completed counts derived from the array
- Stable project IDs used as React keys
- Responsive layout
- No API or CRUD functionality

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
```

The production files are written to `dist/`.

## Change the sample data

Edit the `projects` array in `src/App.jsx`. The table rows and summary cards update from that array automatically.
