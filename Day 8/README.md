# Day 8 Leave Management

A React + Vite leave-management app using MUI, Axios, React Router, and CSS.

## API

Set `VITE_LEAVE_API_URL` in `.env.local` to the writable API base URL. The app uses:

- `GET /leaves`
- `GET /leaves/:id`
- `POST /leaves`
- `PUT /leaves/:id`
- `DELETE /leaves/:id`

The Day 7 MockAPI project base URL is included as a default, but the `/leaves` resource must exist and be writable on that project.

## Features

- Leave request list, create, edit, delete, and details routes
- Status filter and live summary counts
- Required-field and end-date validation
- Loading, empty, retry/error, and mutation states
- Responsive MUI/CSS layout based on the supplied design

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```
