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
  "score": "6-3 6-4 6-2",
  "winner": "Carlos Alcaraz [1]"
}
```

Fields:
- `event` — `MS` (Men's Singles) or `WS` (Women's Singles)
- `round` — `R1` … `R7` (R7 = Final), or `QF`, `SF`, `F`
- `player1` / `player2` — names as you want them displayed
- `score` — plain text, sets separated by spaces
- `winner` — must match exactly one of `player1` or `player2` so the name is highlighted green

---

## Adding match highlights / funny moments

**Highlights** — append to `highlight_links` (can be a URL string or an object):

```json
"highlight_links": [
  "https://youtube.com/watch?v=example",
  {"url": "https://youtube.com/watch?v=abc", "description": "Alcaraz tweener winner vs Murray"}
]
```

**Funnies** — for off-court content, TV moments, crowd reactions etc., append to `funnies`:

```json
{
  "description": "Cliff Richard serenade, Centre Court rain delay",
  "url": "https://example.com/clip",
  "source": "BBC Sport"
}
```

Fields for funnies:
- `description` — what it is (shown as the main label)
- `url` — optional link
- `source` — optional source/credit line

---

## File structure

```
index.html    — single page, three tabs
style.css     — dark-green theme, no dependencies
app.js        — fetches draw.json, renders all three panels
draw.json     — THE source of truth for all data
CLAUDE.md     — this file
```

## Serving locally

Any static file server works:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```
