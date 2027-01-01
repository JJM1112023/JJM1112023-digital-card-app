# JJM1112023-digital-card-app

A small single-page digital business card built with React and Vite. It shows a name, a job title, a short bio, and links to call, email, and open an inventory page. A short Contact section repeats the same details as text.

## Edit your details

All personal details and the inventory link live in one file:

`src/card.config.js`

Open that file and replace the placeholder values:

- `name` - your display name.
- `jobTitle` - your job title line.
- `bio` - a one-line bio.
- `phone.display` and `phone.href` - the number shown and the `tel:` link target.
- `email.display` and `email.href` - the address shown and the `mailto:` link target.
- `inventory.label` and `inventory.href` - the button text and your inventory page URL.

The current values are safe placeholders. They are not real contact details.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL that Vite prints.

## Test and build

```bash
npm test
npm run build
```

## Files

- `index.html` - page entry point.
- `src/main.jsx` - mounts the React app.
- `src/card.config.js` - your personal details and inventory link.
- `src/App.js` - the digital card component.
- `src/App.css` - card layout and mobile-friendly styles.
- `src/App.test.jsx` - render tests for the card and its links.
- `.github/workflows/deno.yml` - CI: file checks, tests and build.
