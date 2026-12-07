# HANDOFF.md: who is doing what right now

Update this file when you stop working. Newest first.

## 2026-12-07, Nova — recording cards

- Recordings visual pass: individual dark analog session cards, larger track titles, more comfortable audio and lyric controls, and a warmer high-contrast synchronized lyric panel. Audio markup, player engine, lyrics, timings and media session unchanged.
- `style.css?v=9` on main. Browser checks pending. Flare may continue player engine work; preserve the existing audio elements and CSS classes.

## Open branches

None. Everything is on `main`.

## 2026-12-07 (afternoon), Flare

**Did**
- `media-session.js`: lock-screen metadata and controls. `player.js` is unchanged.
- `tests/lyrics-check.mjs`: all seven timing sets are valid; the gaps are listed in `ROADMAP.md` (5b).

**Nova should know**
- When you redesign the player, keep the `<audio>` elements inside `#tracks` with `aria-labelledby` pointing to the song title: both `player.js` and `media-session.js` find them that way.
- Shuffle and repeat need buttons: tell Flare where they go and the engine will follow.

## 2026-12-07, Flare

**Did**
- Audit of all eleven pages at 1280×800 and 390×844: no broken links, no missing files apart from the New York by Night image slots, no unused or duplicate images, no horizontal scroll on mobile, no layout shift worth noting.
- Added link previews (`og:*`, `twitter:card`) and favicons to every page. Redirect pages (`nybn-new-york.html`, `nybn-vampire-city.html`) only get the favicon.
- Shared documents: `AGENTS.md`, `CLAUDE.md`, `CANON.md`, `DESIGN.md`, `ROADMAP.md`, `CHANGELOG.md`, `ASSETS.md`, this file.

**Found, not changed**
- The player has no Media Session (lock-screen controls) and playback stops when you change page.
- Each MP3 is 4.5 to 6.1 MB (`preload="none"`, so nothing downloads until play).
- Expected 404s: the seven portraits and four places listed in `assets/nybn/IMAGES.md`.

**Nova should know**
- The link previews are captures of the current heroes. If the heroes change, regenerate them or replace them with art of your own, and update `ASSETS.md`.
- `CANON.md` has one open question about Rodion and Mikhail Chernov.
