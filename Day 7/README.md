# Day 7 Project Workspace

A React + Vite practice app that carries forward the Day 4 project dashboard and adds an employee directory.

## Mock API

Set `VITE_EMPLOYEES_API_URL` in `.env.local` to the mock API base URL. The app uses:

- `GET /employees`
- `POST /employees`
- `PATCH /employees/:id`
- `DELETE /employees/:id`

The supplied project base URL is:

```dotenv
VITE_EMPLOYEES_API_URL=https://6b2e52f5e8db50601fe20b80.mockapi.io
```

Restart Vite after changing the environment file.

## Features

- Switch between the existing project dashboard and the Employees page
- Employee records loaded from and written to the mock `/employees` API
- Loading, empty, retry/error, and mutation-pending states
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
