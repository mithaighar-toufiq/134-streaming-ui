# #134 Streaming UI — Intermediate

A streaming-service interface ("StreamVault") with a fictional catalogue of 18 invented titles. Browse rows, search, filter, open details, save a watchlist, and try the clearly labelled demo player.

## Features
- Browse rails: Continue Watching, Trending Now, Top Rated, and per-genre rows
- Live search by title/genre, genre filter, and sorting (popularity, rating, year, A–Z), with an empty state for no matches
- Posters generated purely with CSS gradients + inline SVG shapes — no image files
- Detail modal with synopsis, rating, runtime, and your saved watch progress
- Watchlist (add/remove, dedicated view, empty state) persisted in `localStorage`
- Mock player screen labelled "DEMO PLAYER — NO REAL VIDEO" with simulated progress, pause/resume, and progress saved per title so Continue Watching works

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no dependencies).

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, inline SVG logo/poster art, `localStorage` only.

## Honest limits
- All titles, ratings, and synopses are fictional sample data.
- There is **no real video and no streaming** — the player only animates a progress bar locally.
- Watchlist and progress live only in this browser.

Built by MITHAIGHAR TOUFIQ
