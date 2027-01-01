# JJM1112023-digital-card-app

A small React demo app titled "iHubGo Clone". It renders a header, a sidebar with navigation links (What's New, Trending, Categories), and a grid of demo post cards with a "Read More" button.

This is a post-grid demo. It is not a digital business card and has no inventory or contact links yet.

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
- `src/App.js` - the demo post-grid component.
- `src/App.css` - layout and card styles.
- `src/App.test.jsx` - basic render tests.
- `.github/workflows/deno.yml` - CI: file checks, tests and build.
