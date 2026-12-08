# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static website for `saranvisa.cloud`: a single page showing live clocks for New York, India, Germany, and Australia (Sydney), plus live weather (current conditions, hourly, and a 7-day outlook) for Charlotte, NC and Mooresville, NC. Plain HTML/CSS/JS with no build step, package manager, framework, linter, or tests. Files are served as-is by an Nginx Docker container on a Hostinger VPS (see Deployment). `.htaccess` is a leftover from an Apache setup and is not used in production.

## Local preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

This does not apply the production Nginx config, so CSP headers, HTTPS redirects, and the custom 404 are only exercised on the VPS.

## Architecture

- `index.html` — markup for the clock cards and weather cards. Each clock card is wired to `script.js` via `data-clock`, `data-date`, and `data-zone-abbreviation` attributes whose value matches an `id` in the `clocks` array. Each weather card is wired via `data-weather-now`, `data-weather-icon`, `data-weather-temp`, `data-weather-condition`, `data-weather-updated`, `data-weather-hourly`, and `data-weather-daily` attributes whose value matches an `id` in the `weatherCities` array.
- `script.js` — builds `Intl.DateTimeFormat` formatters per IANA time zone once, then updates all clock cards on a self-rescheduling `setTimeout` aligned to the start of each second. India's abbreviation is hardcoded to `IST` because `Intl` returns `GMT+5:30`; other zones get their abbreviation (EST/EDT, CET/CEST) from `formatToParts`. Also fills `#current-year` in the footer. Weather cards are fetched from Open-Meteo (`api.open-meteo.com`, no API key required) on page load and refreshed on an independent `setInterval` (~20 minutes) — unrelated to the clock's per-second loop. A `weatherCodeMap` translates Open-Meteo's WMO weather codes into an emoji icon and label (no external icon fonts/CDNs, per CSP). Each city's fetch failure is caught independently so one city going down doesn't blank out the other.
- `style.css` — theme colors are CSS custom properties on `:root`, overridden in a `prefers-color-scheme: dark` block. Both `.clock-grid` and `.weather-grid` go from a 2-column grid to 1 column below 760px; weather cards reuse the same custom properties as clock cards, so dark mode needs no extra rules.
- `404.html` — shares `style.css`, served through Nginx `error_page 404`.

To add a clock city: add an entry to `clocks` in `script.js` **and** a matching `<article class="clock-card">` in `index.html` (and adjust `.clock-grid` columns if needed; it is currently 2 columns holding 4 cards).

To add a weather city: add an entry to `weatherCities` in `script.js` (with hardcoded `lat`/`lon`/`timeZone`) **and** a matching `<article class="weather-card">` in `index.html` (and adjust `.weather-grid` columns if needed; it is currently 2 columns holding 2 cards).

## Deployment

Hosted on a Hostinger VPS (`2.25.251.102`) as a Docker Compose project in `/docker/saranvisa-site/` (`docker-compose.yml`, `nginx.conf`), running the `nginx:alpine` container `saranvisa-site-website-1` on ports 80/443. TLS certs come from Let's Encrypt (`/etc/letsencrypt`, ACME webroot `/var/www/certbot`).

- The container bind-mounts only four files read-only from this directory: `index.html`, `style.css`, `script.js`, `404.html`. Editing them here makes the change live; if it doesn't show, run `docker restart saranvisa-site-website-1`.
- A **new file** (image, extra CSS/JS, another page) is not served until it is added to the `volumes:` list in `/docker/saranvisa-site/docker-compose.yml` and the container is recreated (`docker compose up -d` in that directory).
- After editing `nginx.conf`: `docker exec saranvisa-site-website-1 nginx -s reload`. If the site doesn't pick up the change, `docker restart saranvisa-site-website-1` — editors that save by replacing the file (rather than writing in place) swap the inode, and Docker's single-file bind mount keeps the old one until the container restarts.
- Verify: `curl -sI https://saranvisa.cloud`.
- `nginx.conf` lives only at `/docker/saranvisa-site/nginx.conf` on the VPS, outside this repo, so it is never committed to this (or any) git repo — do not add it here.
- `nginx.conf` also reverse-proxies `/mcp` on this same domain to an unrelated healthcare MCP server (see `/root/ai-agent/03-custom-mcp-server-healthcare` for what it does) running on the VPS host outside this Docker Compose project. It shares nothing with this site besides the domain and TLS termination — it's not one of the four mounted files, has no entry in `docker-compose.yml`'s `volumes:`, and isn't covered by anything in this file's Architecture/Constraints sections. It is **not authenticated at the nginx layer**; the MCP server's own host-header allowlist is a DNS-rebinding guard, not access control. Don't assume this site's CSP or routing rules say anything about what that endpoint allows, and don't put connection details (internal IPs, ports, env values) for it in this repo.
- The weather feature requires the CSP's `connect-src` to allowlist `https://api.open-meteo.com` (see Constraints below). This is a one-time `nginx.conf` edit + `nginx -s reload` on the VPS; no `docker-compose.yml`/volume changes are needed since weather uses only the four already-mounted files.

## Cache busting

CSS/JS are cached for 30 days. References carry a version query string (`style.css?v=1`, `script.js?v=1` in `index.html`; `/style.css?v=1` in `404.html`). **When changing `style.css` or `script.js`, bump `v` in both HTML files** so returning visitors get the new file.

## Constraints from `nginx.conf` (mirrors the old `.htaccess`)

- The Content-Security-Policy (set in `nginx.conf`) is `'self'` only for scripts, styles, and images (plus `data:` images). **No inline `<script>`/`<style>`, `style=""` attributes, event-handler attributes, or third-party CDNs/fonts** — they will be blocked in production. Put all code in `script.js`/`style.css` (or new same-origin files).
- There is no `connect-src` directive by default, so it falls back to `default-src 'self'` — any `fetch()`/XHR to a third-party domain is blocked unless that domain is explicitly allowlisted. The weather feature needs `connect-src 'self' https://api.open-meteo.com;` added to the CSP header in `nginx.conf` (mirrored in the unused `.htaccess` for documentation parity). Adding a new third-party API later means adding its origin here too.
- CSS/JS are cached for 30 days (see Cache busting).
- Dotfiles are denied except `/.well-known/` (ACME).
- HTTP and `www.` are 301-redirected to `https://saranvisa.cloud`.
- Security headers (HSTS, nosniff, X-Frame-Options, etc.) are repeated inside the CSS/JS `location` block because `add_header` there overrides server-level ones.
