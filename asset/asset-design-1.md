# Algo Trading Explore — Asset & Design Guide

Look and feel for the app, based on six reference screenshots (a "paper collage" style: cream paper, navy ink, one orange accent, bold monospace headlines, hard-edged shadows).

Colors and fonts are **estimated by eye from the screenshots**, not measured from source files. Treat hex values as a starting point and adjust after seeing them on screen. Reuse the style, not the reference's own content (names, photos, logo).

## 1. Style in one paragraph

A light, printed-paper look. Warm cream page, off-white "paper" cards, dark navy text, and a single orange accent used sparingly for the one thing that matters on each screen. Headlines are bold, uppercase monospace. Cards and buttons have a thin navy outline and a solid offset shadow (no blur). Small labels look like cut-out tags.

## 2. Colors

### 2.1 Brand palette

| Token | Hex | Use |
|---|---|---|
| `--bg-page` | `#EFEDE3` | Page background (warm cream) |
| `--bg-paper` | `#F7F5EE` | Cards, panels, tags (off-white paper) |
| `--bg-paper-alt` | `#E4E1D8` | Second surface, table stripes, inactive tabs |
| `--ink` | `#0E1F3D` | Main text, outlines, dark tags (navy) |
| `--ink-soft` | `#5B6478` | Secondary text, captions |
| `--line` | `#C9C5B8` | Dividers, slider tracks, table lines |
| `--accent` | `#E4673A` | Primary accent (orange): active button, highlight tag, key headline band |
| `--accent-dark` | `#C4532B` | Hover / pressed state of the accent |
| `--mint` | `#5CC8B4` | Completed / check marks only |

### 2.2 Trading colors (added for this app)

The references have no profit/loss colors. The orange accent sits close to red, so loss uses a deeper crimson, and orange is never used to mean "negative".

| Token | Hex | Use |
|---|---|---|
| `--positive` | `#1E7F56` | Positive trend, profit, "Consider" |
| `--positive-bg` | `#DCEFE4` | Chip / row background for positive |
| `--negative` | `#B3261E` | Negative trend, loss, "Don't consider" |
| `--negative-bg` | `#F6DEDA` | Chip / row background for negative |
| `--neutral` | `#5B6478` | Neutral trend |
| `--neutral-bg` | `#E4E1D8` | Chip background for neutral |
| `--warning` | `#B7791F` | "Partial" badge, stale data |
| `--paper-mode` | `#0E1F3D` on `#F7F5EE` | PAPER badge (outlined) |
| `--live-mode` | `#F7F5EE` on `#B3261E` | LIVE badge (filled, so it can't be missed) |

Rules:
- Never rely on color alone. Pair every label with a word, sign or arrow (▲ +1.2%, ▼ −0.8%).
- Text on orange is **navy**, not white (white on this orange is hard to read).
- Orange appears at most once or twice per screen.

## 3. Fonts

All free on Google Fonts. The references look like the IBM Plex family; this is the closest match by eye.

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / headlines | **IBM Plex Mono** | 700 | Uppercase, letter-spacing 0.02em |
| Labels, tags, buttons, menu | **IBM Plex Mono** | 600 | Uppercase, letter-spacing 0.12em |
| Body text, descriptions, "Why?" notes | **IBM Plex Sans** | 400 / 600 | Sentence case |
| Numbers, prices, tables, code | **IBM Plex Mono** | 500 | `font-variant-numeric: tabular-nums` so digits line up |
| Fallbacks | `ui-monospace, Menlo, monospace` / `system-ui, sans-serif` | | |

### Type scale

| Token | Size / line height | Use |
|---|---|---|
| `display` | 48 / 52 px | Dashboard headline number |
| `h1` | 32 / 38 px | Page title |
| `h2` | 22 / 28 px | Card title |
| `h3` | 16 / 22 px | Section label |
| `body` | 15 / 23 px | Text |
| `small` | 13 / 18 px | Captions, timestamps |
| `tag` | 11 / 14 px | Chips, badges (uppercase, wide spacing) |

## 4. Shape, borders and shadows

| Item | Value |
|---|---|
| Corner radius | 2 px on cards and buttons; 0 on tags. No rounded pills. |
| Outline | 2 px solid `--ink` on cards, buttons, inputs |
| Shadow (card) | `6px 6px 0 var(--ink)` (solid, no blur) |
| Shadow (button) | `3px 3px 0 var(--ink)`; on press, shift the button 2 px and shrink the shadow |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48 px |
| Card padding | 24 px |
| Divider | 1 px `--line`; a 2 px `--accent` rule under page titles |

## 5. Components

- **Primary button:** `--accent` fill, navy text, navy outline, hard shadow. One per view.
- **Secondary button:** `--bg-paper` fill, navy text, navy outline. ("Why?", Pause, Refresh.)
- **Danger button:** `--bg-paper` fill, `--negative` text and outline. (Stop, Close position.)
- **Tag / chip:** three variants: paper (navy text), navy (cream text), orange (navy text). Uppercase mono, 4 × 10 px padding.
- **Trend label:** chip using the positive / neutral / negative pairs from §2.2, with an arrow.
- **Card:** paper background, 2 px outline, hard shadow, mono uppercase title.
- **Numbered step / row marker:** small navy square with cream mono number ("01").
- **Key figure band:** a full-width orange strip behind the single most important number or headline.
- **Table:** mono numbers right-aligned, 1 px `--line` rows, header in tag style.
- **Slider / progress:** 4 px `--line` track, navy fill, round navy handle.
- **Callout / note:** paper background with a 4 px `--accent` left border.
- **Side menu:** cream background, mono uppercase items; active item gets an orange left bar and navy text.

## 6. Texture and motion (optional)

- **Paper grain:** a very faint noise overlay (2–3% opacity) on the page background. Skip on data tables.
- **Torn or tilted labels:** fine for the Dashboard headline and empty states; rotate at most 1–2°. Keep data cards, tables and charts straight so numbers stay readable.
- **Motion:** 150–200 ms ease-out on hover and press. Respect `prefers-reduced-motion`.

## 7. Charts

| Element | Color |
|---|---|
| Up candle / positive line | `--positive` |
| Down candle / negative line | `--negative` |
| Neutral line, index line | `--ink` |
| Highlighted series, entry/exit markers | `--accent` |
| Grid | `--line` at 50% opacity |
| Chart background | `--bg-paper` |
| Heatmap | `--negative` → `--bg-paper-alt` → `--positive` |

## 8. Ready-to-use tokens

```css
:root {
  --bg-page: #EFEDE3;
  --bg-paper: #F7F5EE;
  --bg-paper-alt: #E4E1D8;
  --ink: #0E1F3D;
  --ink-soft: #5B6478;
  --line: #C9C5B8;
  --accent: #E4673A;
  --accent-dark: #C4532B;
  --mint: #5CC8B4;
  --positive: #1E7F56;
  --positive-bg: #DCEFE4;
  --negative: #B3261E;
  --negative-bg: #F6DEDA;
  --neutral: #5B6478;
  --neutral-bg: #E4E1D8;
  --warning: #B7791F;
  --font-mono: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  --font-sans: "IBM Plex Sans", system-ui, sans-serif;
  --radius: 2px;
  --shadow-card: 6px 6px 0 var(--ink);
  --shadow-btn: 3px 3px 0 var(--ink);
}
```

```js
// tailwind.config.js (theme.extend)
colors: {
  page: "#EFEDE3", paper: "#F7F5EE", "paper-alt": "#E4E1D8",
  ink: "#0E1F3D", "ink-soft": "#5B6478", line: "#C9C5B8",
  accent: "#E4673A", "accent-dark": "#C4532B", mint: "#5CC8B4",
  positive: "#1E7F56", negative: "#B3261E", warning: "#B7791F",
},
fontFamily: {
  mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
  sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
},
boxShadow: { card: "6px 6px 0 #0E1F3D", btn: "3px 3px 0 #0E1F3D" },
borderRadius: { DEFAULT: "2px" },
```

Font import: `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans:wght@400;600&display=swap`

## 9. Implementation (2026-11-17)

Built as a **third theme, "Paper"**, next to dark and bright. Nothing was removed from the old looks.

| Item | How |
|---|---|
| Switch | The header button cycles Paper → dark → bright; the icon shows the look you get next. Choice is saved in the browser (`theme`). |
| Default | Paper. It is shown once to every browser when it arrives (`theme-paper-seen`), then the saved choice wins. |
| Where the theme lives | `frontend/src/theme-paper.css`. It re-maps the Tailwind colour variables the components already use (same method as bright mode) and adds the shape rules: 2 px navy outlines, solid offset shadows, mono uppercase headings, buttons, tags and table headers. No component has Paper-only classes. |
| Fonts | IBM Plex Mono / Sans from Google Fonts, linked in `frontend/index.html`. Used by the Paper theme only. |
| Charts and heatmaps | Colours in TSX are now CSS variables (`--c-line`, `--c-up`, `--c-down`, `--heat-pos`, …) defined per theme in `index.css` / `theme-paper.css`, so charts follow §7. |
| Orange | Solid primary buttons, the selected switch knob, the page-title rule, active tab underline, link underlines. Former blue text and tints are navy. |
| Tilt | Only the app name (−1.5°) and the profit / loss stamp and note (−2°). Cards, tables and charts are straight. |
| Card shadow | 5 px instead of 6 px (dense pages). |
| Motion | 150 ms on hover and press; all animation is off with `prefers-reduced-motion`. |

### Profit / loss effects (Paper Trade, all themes) — `frontend/src/effects.css`

| Effect | Where |
|---|---|
| Value flash: a money figure flashes green (up) or red (down) for about 1.4 s when it changes while the page is open | Every `Money` value (booked, open, last session, per trade, trade P&L) |
| Stamp: a small tilted tag, ▲ PROFIT or ▼ LOSS, that stamps in | Net P&L on each run card and on the run page |
| Win / loss edge: a green or red bar on the left of the row | Closed trades and shadow trades |
| Booked note: a tilted note bottom-right for 5 s (“▲ Profit booked · AAPL +$123.45”), and the new row flashes | Run page, live paper runs only, when a position closes (stop, target, manual Close position) |

Colour is never alone: every effect also has a sign, an arrow or a word.

### Going back to the old design

- **Just the look:** click the theme button until dark or bright is shown. The old looks are unchanged.
- **Remove everything:** `requirements/asset-old-bkp/` holds the frontend source as it was before this work; its `README.md` has the restore command.
- When the new design is accepted, delete `requirements/asset-old-bkp/`.

Not checked in a browser on the build machine (no browser there): the build and type check pass; fine-tuning after a look on screen is expected.

## 10. Open questions
- How much paper texture / torn-edge decoration on data pages? (Now: faint grain on the page background only.)
- App logo and name styling. (Now: the name as a tilted navy label with an orange offset.)
- Should the Paper theme get its own dark variant?

