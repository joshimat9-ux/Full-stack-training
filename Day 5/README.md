# Day 5 Employee Practice App

A React + Vite practice app that carries forward the Day 4 project dashboard and adds an employee directory.

## Mock API

Set `VITE_EMPLOYEES_API_URL` in `.env.local` to the mock API base URL. The app uses:

- `GET /employees`
- `POST /employees`
- `PATCH /employees/:id`
- `DELETE /employees/:id`

The checked-in `.env.local` currently uses `https://example.mockapi.io`, which is a placeholder and may not contain your writable project. Replace it with the project URL supplied by MockAPI or your instructor, for example:

```dotenv
VITE_EMPLOYEES_API_URL=https://YOUR-PROJECT-ID.mockapi.io
```

Restart Vite after changing the environment file.

## Features

- Switch between the existing project dashboard and the Employees page
- Employee records stored in React state (no API or persistence)
- Controlled create and edit form for name, email, department, and status
- Required-field, email-format, and case-insensitive duplicate-email validation
- Search employees by name and filter by department
- Active and inactive summary counts
- Confirm before deleting an employee
- Responsive layout

The app opens on the Employees page with two sample records. Use the sidebar to switch to the Day 4 project dashboard.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```
