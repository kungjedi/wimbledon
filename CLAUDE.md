# Wimbledon 2026 Tracker

Static single-page tracker. All data lives in `draw.json`. Edit that file and push — no build step.

## Key dates

| Event | Date |
|---|---|
| Seeds announced | ~20 June 2026 |
| First round | 29 June 2026 |
| Finals weekend | 11–12 July 2026 |

---

## Refreshing seeds

Seeds are announced roughly a week before the tournament. Update `draw.json` → `seeds.ms` and `seeds.ws` (32 entries each):

```json
{"seed": 1, "name": "Carlos Alcaraz", "nationality": "ESP"}
```

Fields:
- `seed` — integer 1–32
- `name` — full name as printed on the draw sheet
- `nationality` — IOC three-letter code (e.g. `GBR`, `USA`, `ESP`)

---

## Adding results

Append objects to `draw.json` → `results`:

```json
{
  "event": "MS",
  "round": "R1",
  "player1": "Carlos Alcaraz [1]",
  "player2": "Qualifier",
  "score": "6-3 6-4 6-2"
}
```

Fields:
- `event` — `MS` (Men's Singles) or `WS` (Women's Singles)
- `round` — `R1` … `R7` (R7 = Final), or `QF`, `SF`, `F`
- `player1` / `player2` — names as you want them displayed
- `score` — plain text, sets separated by spaces
- `id` — optional, used to link a highlight URL (see below)

---

## Adding match highlights / funny moments

**Highlights** — add to `draw.json` → `highlight_links` as a dict keyed by result `id`:

```json
"highlight_links": {
  "ms-r1-alcaraz": "https://youtube.com/watch?v=abc"
}
```

Then on the matching result, set `"id": "ms-r1-alcaraz"` — the score becomes a clickable link.

**Funnies** — for off-court content, TV moments, crowd reactions etc., append to `funnies`:

```json
{
  "headline": "Cliff Richard serenade, Centre Court rain delay",
  "url": "https://example.com/clip",
  "summary": "He did it again.",
  "source": "BBC Sport"
}
```

Fields:
- `headline` — shown as the main label (links if `url` present)
- `url` — optional link
- `summary` — optional description line
- `source` — optional source/credit line

---

## File structure

```
index.html    — single page, three tabs, CSS inlined
app.js        — fetches draw.json, renders all three panels
draw.json     — THE source of truth for all data
CLAUDE.md     — this file
```

## Serving locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
