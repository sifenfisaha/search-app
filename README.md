# search-app

A tiny demo of a debounced search input backed by an Express API.

## Structure

- `client/` — static frontend (`index.html`, `app.js`)
- `server/` — Express server exposing `GET /api/search?q=...`

## Run

Start the server:

```bash
cd server
npm install
node index.js
```

The server listens on `http://localhost:8000`.

Open `client/index.html` in your browser (or serve it with any static
file server) and start typing in the search box.

## How it works

- The client debounces input by 500ms and tags each request with an
  incrementing ID so stale responses are discarded.
- The server filters an in-memory list of fruit names by substring and
  delays the response by 500ms to simulate latency.
