# Lab 4 - Your First API Endpoint

## What it is
- `server.js` - a minimal Express server with exactly one route, `GET /api/products`, that returns a hardcoded array of 6 products as JSON with status `200`
- `public/index.html` - one plain HTML page that fetches `/api/products` and shows the list
- No database is used (optional for this lab)

## How to run
1. Install Node.js
2. In this folder run `npm install`, then `npm start`
3. Open http://localhost:3000 to see the page
4. Open http://localhost:3000/api/products to see the raw JSON

The server also hands out the HTML file (`express.static`), so the page and the API share one address and `fetch("/api/products")` works.
