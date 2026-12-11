# Responsive employee directory

## Run

No installation or build step is required. Open `index.html` in a web browser:

1. In File Explorer, open this folder.
2. Double-click `index.html` (or right-click it and choose **Open with** to select a browser).

Alternatively, open PowerShell in this folder and run:

```powershell
Start-Process .\index.html
```

## Page contents

- An employee details form, summary cards, and a five-row employee table.
- The summary counts are static: 5 total, 3 active, and 2 inactive.
- At narrow widths, form fields and summary cards stack, while the table scrolls horizontally within its own area.
- Keyboard navigation has visible focus indicators.

The page is a static HTML mockup with no JavaScript. The browser validates required fields and email format. A valid submission reloads the page with the form values in the URL; it does not save an employee or change the list. **Reset / Cancel** clears the form.

## Screenshots

- [375px layout](./Day2-375px.png)
- [1280px layout](./Day2-1280px.png)
