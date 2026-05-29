# Unfazed Streetwear Market — P&L Dashboard

An interactive, dark "fintech"-style profit & loss dashboard for the Unfazed Streetwear Market event series (Unfazed Exhibit LLC). Switch between events in the left rail; every figure is click-to-edit and totals/margins recompute live.

## Events
| Month | Host | Status |
|-------|------|--------|
| Sep 2025 | Fanum | Actuals |
| Dec 2025 | Duke Dennis | Actuals |
| Feb 2026 | Quan | Actuals |
| Apr 2026 | Lil Yachty | Actuals (Posh) |
| Jun 2026 | DDG | Projected (2025 figures) |
| Aug 2026 | Quavo | Upcoming — tickets projected, sponsorship projected |
| Oct 2026 | Host TBD | Placeholder — tickets/sponsorship/host TBD |
| Dec 2026 | Host TBD | Placeholder — tickets/sponsorship/host TBD |

A **YTD 2026** tab in the left rail rolls up every 2026 market into a single read-only P&L, with each section broken down by event.

Each P&L covers **Vendor Revenue**, **Ticket Revenue**, optional **Sponsorship Revenue**, **Venue Cost**, **Host Cost**, and optional **Marketing Cost**, plus Net Profit and Net Margin.

## Run locally
It's a static site — no build step. Either open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

A local server is recommended so the browser can load `data.js` and the `.jsx` files.

## Deploy on GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Select your branch and the `/ (root)` folder, then **Save**.
4. Your dashboard goes live at `https://<user>.github.io/<repo>/`.

## Project structure
```
index.html                  Entry point (GitHub Pages serves this)
Unfazed P&L Dashboard.html   Same dashboard (original named copy)
data.js                      All event/P&L data — edit here to change numbers
components.jsx               Presentational React components
app.jsx                      App shell, event switching, live recalc, Tweaks
tweaks-panel.jsx             Tweaks panel controls (accent, detail, % column)
assets/                      Ticketing-platform source screenshots
```

## Editing the numbers
- **In the browser:** click any dollar amount and type a new value.
- **In code:** edit the `amount` fields in `data.js`. Subtotals, totals, and margins are derived automatically.

## Tech
Plain HTML/CSS + React 18 (UMD) with in-browser Babel. No bundler, no dependencies to install.
