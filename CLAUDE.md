# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal profile/portfolio site (Korean) for 안기봉, SI사업 부문장 at (주)두비스. Plain HTML/CSS/JS — no build tooling, no package manager, no framework.

## Running / previewing

There is no build or dev-server step. Open `index.html` directly in a browser (e.g. `Start-Process index.html` on Windows), or serve the folder with any static file server if `file://` asset loading becomes an issue. There are no lint or test commands — none are configured.

## Architecture

- `index.html` — all markup and all page sections in one file, in document order: header/nav → `#home` (hero) → `#about` → `#values` (핵심가치) → `#skills` → `#projects` → `#contact` → footer.
- `style.css` — only the handful of things Tailwind's CDN build can't express: scroll-reveal keyframe classes (`.reveal` / `.reveal.is-visible`), staggered `nth-child` transition delays for `.skill-card` / `.project-card`, scrollbar styling, and the `#site-header.scrolled` state.
- `script.js` — vanilla JS, no modules/bundler. Wires up: header scroll state + top progress bar, mobile menu toggle, `IntersectionObserver`-driven scroll-reveal (`.reveal` elements), `IntersectionObserver`-driven active-nav-link highlighting, scroll-to-top button, and a generic clipboard-copy handler.
- `assets/` — `dobis-icon.png` and `dobis-logo.png`, the (주)두비스 logo mark cropped out of a larger source letterhead image and reprocessed so the white background is transparent and the wordmark is white (so it sits on the site's dark background without a white badge behind it). These are derived assets, not the original source file — if they ever need to be regenerated from a fresh logo/letterhead image, redo it with an alpha-key approach: treat near-grayscale pixels as text (recolor to white, alpha = 255 − min(R,G,B)) and treat saturated pixels as the icon mark (keep original hue, same alpha formula) so anti-aliased edges blend correctly against any background.

## Styling approach

Tailwind is loaded via the CDN script (`<script src="https://cdn.tailwindcss.com">`) with an inline `tailwind.config` in `index.html` (`<head>`) that extends the theme with:
- `fontFamily.sans` → Noto Sans KR
- custom color scales `brand` (indigo) and `dobis` (the logo's cyan/sky blue) — prefer `dobis-*` for anything tied to brand identity, `brand-*` for general UI accents (buttons, links)
- `fadeUp` / `blob` keyframes and animations for the hero background blobs

Dark theme only (`bg-slate-950` base), no light-mode variant is implemented.

## Conventions used in this codebase

- New sections should follow the existing pattern: a `<span>` eyebrow label in `text-dobis-400`, an `<h2>` heading, then content — wrapped in a `<section id="...">` with `border-t border-white/5` to separate from the previous section, alternating `bg-white/[0.015]` for visual rhythm.
- Any element that should animate in on scroll gets the `reveal` class (handled automatically by the `IntersectionObserver` in `script.js` — no per-element JS needed).
- Copy-to-clipboard buttons follow a data-attribute pattern, not one-off handlers: `class="copy-btn"` + `data-copy-target="<id-of-element-with-text>"` + `data-default-label` / `data-copied-label`, with a nested `<span class="copy-btn-text">`. `script.js` wires all `.copy-btn` elements generically — add new copyable fields (e.g. another phone/email) by following this markup pattern rather than writing new JS.
- Nav links use `.nav-link` (desktop) / `.mobile-nav-link` (mobile menu); both must point to the same section `id`s for the active-link `IntersectionObserver` and mobile-menu-close behavior to keep working.
