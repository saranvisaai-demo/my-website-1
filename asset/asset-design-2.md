# Algo Trading Explore — Asset & Design Guide 2 ("Stone & Light" style) — app theme name: **Terracotta**

Second design option, based on one reference screenshot: warm cream background, terracotta, deep teal and mustard, a classic serif headline, pill-shaped buttons and soft arch shapes. Calmer and warmer than design 1 (paper collage, `asset-design.md`).

Colors and fonts are **estimated by eye from the screenshot**, not measured from source files. Treat hex values as a starting point and adjust on screen. This guide reuses the style only, not the reference's text.

Built 2026-11-28 as the app's **fourth theme, "Terracotta"** (see §11).

## 1. Style in one paragraph

Warm, calm and editorial. A soft cream page with flat color blocks, no outlines and no hard shadows. One classic serif for headlines, a clean sans-serif for everything else. Shapes are rounded: pill buttons, rounded-top tabs and arch shapes. Deep teal carries text and structure; terracotta is the main accent; mustard is a small highlight.

## 2. Colors

### 2.1 Brand palette (from the screenshot)

| Token | Hex | Use |
|---|---|---|
| `--bg-page` | `#FCF6E8` | Page background (warm cream) |
| `--bg-card` | `#FFFBF2` | Cards and panels (slightly lighter cream) |
| `--bg-muted` | `#F3EBDA` | Second surface, table stripes, inactive tabs |
| `--ink` | `#1E383C` | Main text, headings, primary dark blocks (deep teal) |
| `--ink-soft` | `#5E6B66` | Secondary text, captions |
| `--line` | `#BDBDB5` | Dividers, borders, placeholder bars (warm grey) |
| `--accent` | `#C47448` | Primary accent: main buttons, active menu item, key highlight (terracotta) |
| `--accent-dark` | `#A65D35` | Hover / pressed terracotta |
| `--highlight` | `#E3B85A` | Small highlights: badges, selected chart series, "new" dots (mustard) |

### 2.2 Trading colors (added for this app)

The screenshot has no profit/loss colors, and terracotta sits close to red, so the trading colors are kept clearly separate. Terracotta never means "loss".

| Token | Hex | Use |
|---|---|---|
| `--positive` | `#2F7A55` | Positive trend, profit, "Consider" |
| `--positive-bg` | `#E2EFE4` | Chip / row background for positive |
| `--negative` | `#A8322A` | Negative trend, loss, "Don't consider" |
| `--negative-bg` | `#F6DFD9` | Chip / row background for negative |
| `--neutral` | `#5E6B66` | Neutral trend |
| `--neutral-bg` | `#ECE6D8` | Chip background for neutral |
| `--warning` | `#B98A2A` | "Partial" badge, stale data (darker mustard so it is readable on cream) |
| `--paper-mode` | `#1E383C` text on `#ECE6D8` | PAPER badge |
| `--live-mode` | `#FFFBF2` text on `#A8322A` | LIVE badge (filled, so it can't be missed) |

Rules:
- Never rely on color alone: pair every label with a word, sign or arrow (▲ +1.2%, ▼ −0.8%).
- Text on terracotta and deep teal is cream (`#FFFBF2`); text on mustard is deep teal.
- Mustard is never used for body text on cream (too low contrast).

## 3. Fonts

All free on Google Fonts. The screenshot headline is a classic book serif similar to Georgia; Source Serif 4 is the closest free match by eye.

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / page titles | **Source Serif 4** | 600 | Sentence or title case, not all caps |
| Card titles | **Source Serif 4** | 600 | |
| Body, labels, buttons, menu | **Inter** | 400 / 500 / 600 | Sentence case |
| Numbers, prices, tables | **Inter** | 500 | `font-variant-numeric: tabular-nums` so digits line up |
| Tickers / codes (optional) | **JetBrains Mono** | 500 | e.g., option symbols, order IDs |
| Fallbacks | `Georgia, serif` / `system-ui, sans-serif` | | |

### Type scale

| Token | Size / line height | Use |
|---|---|---|
| `display` | 44 / 52 px | Dashboard headline |
| `h1` | 32 / 40 px | Page title |
| `h2` | 22 / 30 px | Card title |
| `h3` | 16 / 24 px | Section label (Inter 600) |
| `body` | 15 / 24 px | Text |
| `small` | 13 / 18 px | Captions, timestamps |
| `tag` | 12 / 16 px | Chips, badges (Inter 600) |

## 4. Shape, borders and shadows

| Item | Value |
|---|---|
| Buttons | Full pill: `border-radius: 999px` |
| Cards | 16 px radius |
| Tabs / swatches | Rounded top only (16 px top corners, square bottom), as in the screenshot's three swatches |
| Hero / empty-state shapes | Arches (half-circle top, square bottom) and circles |
| Borders | Mostly none; 1 px `--line` only where needed (tables, inputs) |
| Shadow | Very soft: `0 1px 2px rgba(30,56,60,0.06), 0 4px 12px rgba(30,56,60,0.06)` on cards only |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64 px |
| Card padding | 24 px |
| Layout | Generous white space; content left, illustration or chart right |

## 5. Components

- **Primary button:** terracotta pill, cream text. One per view.
- **Secondary button:** deep teal pill, cream text ("Why?", Refresh).
- **Ghost button:** transparent, deep teal text, 1 px `--line` border, pill.
- **Danger button:** cream pill, `--negative` text and border (Stop, Close position).
- **Chip / badge:** pill, tinted background with dark text (positive / neutral / negative / mustard highlight).
- **Trend label:** chip with arrow and word, using §2.2 pairs.
- **Card:** `--bg-card`, 16 px radius, soft shadow, serif title.
- **Top bar:** cream; logo block in deep teal on the left; status / search in a grey pill on the right (echoes the screenshot's two bars).
- **Side menu:** cream; Inter labels; active item gets a terracotta pill background with cream text.
- **Market tabs:** rounded-top tabs in the three brand colors, e.g., US = terracotta, India = deep teal, Crypto / Commodities = mustard *(default, to confirm)*.
- **Table:** Inter numbers right-aligned, 1 px `--line` rows, header in `--ink-soft` small caps style (Inter 600, 12 px).
- **Callout / note ("Why?" panel):** `--bg-muted` background, 4 px terracotta left border, 12 px radius.
- **Progress / slider:** 6 px rounded track in `--line`, deep teal fill, mustard handle.
- **Empty states and the Dashboard hero:** flat arch-and-circle illustration in terracotta, deep teal and mustard.

## 6. Charts

| Element | Color |
|---|---|
| Up candle / positive line | `--positive` |
| Down candle / negative line | `--negative` |
| Index line, main series | `--ink` (deep teal) |
| Second series | `--accent` (terracotta) |
| Third series / highlighted point, entry/exit markers | `--highlight` (mustard) |
| Grid | `--line` at 40% opacity |
| Chart background | `--bg-card` |
| Heatmap | `--negative` → `--neutral-bg` → `--positive` |

## 7. Motion

- 180–220 ms ease-out on hover and press; buttons lift 1 px on hover.
- Cards fade in softly on load.
- Respect `prefers-reduced-motion`.

## 8. Ready-to-use tokens

```css
:root {
  --bg-page: #FCF6E8;
  --bg-card: #FFFBF2;
  --bg-muted: #F3EBDA;
  --ink: #1E383C;
  --ink-soft: #5E6B66;
  --line: #BDBDB5;
  --accent: #C47448;
  --accent-dark: #A65D35;
  --highlight: #E3B85A;
  --positive: #2F7A55;
  --positive-bg: #E2EFE4;
  --negative: #A8322A;
  --negative-bg: #F6DFD9;
  --neutral: #5E6B66;
  --neutral-bg: #ECE6D8;
  --warning: #B98A2A;
  --font-serif: "Source Serif 4", Georgia, serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 16px;
  --radius-pill: 999px;
  --shadow-card: 0 1px 2px rgba(30,56,60,0.06), 0 4px 12px rgba(30,56,60,0.06);
}
```

Font import: `https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap`

(The guide's Tailwind config snippet is not used: the app uses Tailwind v4 and themes re-map its CSS variables instead, see §11.)

## 9. Design 1 vs. design 2

| | Design 1 (paper collage) | Design 2 (Stone & Light → Terracotta) |
|---|---|---|
| Mood | Bold, punchy, printed | Calm, warm, editorial |
| Headline font | IBM Plex Mono, uppercase | Source Serif 4, sentence case |
| Shapes | Square corners, hard offset shadows | Pills, arches, soft shadows |
| Accent | Orange | Terracotta + mustard |
| Text color | Navy | Deep teal |

## 10. Decisions (2026-11-28)

| Question | Decision |
|---|---|
| Name in the app | **Terracotta** (tooltip "Switch to terracotta design"; `data-theme="terracotta"`) |
| Replace design 1 or switchable? | Switchable. Added as a **fourth** theme; Paper, dark and bright are unchanged. |
| Default | **Not** the default and never forced: it is reached only through the theme button. Paper stays the default for new browsers; saved choices are kept. |
| Cycle order | Paper → dark → bright → Terracotta → Paper |
| Light or dark | Light only (no Terracotta dark variant for now) |

## 11. Implementation (2026-11-28)

| Item | How |
|---|---|
| Where the theme lives | `frontend/src/theme-terracotta.css`, imported in `index.css` after `theme-paper.css`. Same method as bright and Paper: it re-maps the Tailwind colour variables the components already use (`--color-zinc-*`, `sky`, `green`, `red`, `amber`, `violet`, `pos/neu/neg`) and adds shape rules scoped to `[data-theme="terracotta"]`. No component has Terracotta-only classes; no TSX page was changed. |
| Switch | `components/ThemeToggle.tsx`: `terracotta` added to the type, the cycle and the names; new icon (an arch over a circle). `frontend/index.html` accepts `terracotta` as a saved choice before first paint (otherwise it would fall back to Paper). |
| Fonts | Source Serif 4 (600), Inter (400/500/600), JetBrains Mono (500) from Google Fonts, linked in `index.html`. Used by this theme only. |
| Colour mapping | Page `zinc-950` = cream `#FCF6E8`; panels `zinc-900` = muted `#F3EBDA`; borders `zinc-800` = a softer line `#E2DCCD` (the guide's `#BDBDB5` is used for inputs, ghost buttons and tracks; on every table row it looked too heavy); text = deep teal. Former sky blue: solid fills → terracotta, text and tints → deep teal. |
| Headings | `h1` / `h2` in Source Serif 4, sentence case (no uppercase). App name: a deep-teal pill logo block with cream text. Page title (`h2.text-xl`): serif with a short 48 px terracotta bar under it. |
| Cards | `--bg-card`, 16 px radius, soft shadow, light edge, soft fade-in on mount. Ticked-for-Compare run card: terracotta ring. |
| Buttons | All pills. Primary = terracotta with cream text; outlined buttons = ghost (transparent, deep teal, 1 px line); danger = cream pill with red text and line; Complete / Delete etc. keep their meaning colour; amber buttons become mustard with deep-teal text. Hover lifts 1 px with the soft shadow, 200 ms ease-out. |
| Menu | Main menu bar = a muted cream pill; current page = terracotta pill with cream text; hover shade skips the current page (same fix as Paper). Mega-menu panel: 16 px card with a soft shadow; current page link marked with a 3 px terracotta inset edge. |
| Tabs | Underline tabs get a 3 px terracotta rule; selected pill tabs are deep teal with rounded tops; segmented controls are pill groups. |
| Chips | Tinted pills with dark text: positive / negative / neutral / mustard pairs of §2.2. PAPER badge = deep teal on `#ECE6D8`. |
| Callouts | `--bg-muted`, 4 px left edge (amber for notes, red for errors), 12 px radius. |
| Switches | Pill track in `--line`, deep teal when on, mustard knob when on. |
| Tables | Header Inter 600 12 px, spaced capitals, soft ink, muted background; light row lines; tabular numbers. |
| Charts and heatmaps | `--c-line` deep teal, `--c-alt` terracotta, `--c-warn` mustard, `--c-up` / `--c-down` positive / negative, heatmap red → grey → green. Canvas charts on the Index Options pages redraw on theme change already (they watch `data-theme`). |
| Profit / loss effects | `effects.css` works unchanged; stamp is a pill and the booked note a 16 px soft card. |
| Motion | 180–220 ms; all transitions and the card fade are off with `prefers-reduced-motion`. |
| Removing it | Delete `theme-terracotta.css`, its `@import` in `index.css`, the `terracotta` entries in `ThemeToggle.tsx` and in the `index.html` script (plus the font link). Nothing else depends on it. |

Not checked in a browser on the build machine (no browser there): the type check and build pass; fine-tuning after a look on screen is expected.

## 12. Open questions
- Market tab colours (US = terracotta, India = deep teal, Crypto / Commodities = mustard) — the app has no market tab row yet; to use when one is added.
- Arch-and-circle illustration for the Dashboard hero and empty states — not drawn yet (pages have no hero slot).
- App logo.
- Should Terracotta get a dark variant?

