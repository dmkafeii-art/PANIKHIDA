# HANDOFF.md: who is doing what right now

Update this file when you stop working. Newest first.

## 2026-12-08, Nova — Court and Dahlia portraits

- Added Kafeii’s six court portraits to the Council and Sheriff cards. The standalone close-up is Dahlia’s Coterie image.

## 2026-12-08, Nova — Vyse’s approved portrait

- Published Kafeii’s approved portrait revision in the existing Coterie slot and bumped its image URL to v3.

## 2026-12-07 (late night), Nova — Vyse’s portrait and sheet

- Kafeii relayed the player’s confirmations: Vyse’s twin sister is Verity, his Nature is Deviant, and his Demeanor is Dreamer. Updated his coterie card and refined his portrait at the existing WebP path.

## 2026-12-07 (late night), Nova — chronicle and art

- The favors ledger now records Amparo’s alliance, Úlfrik’s shelter and Rui’s help at the hangar. No formal boon direction or remaining balance for Paris was confirmed.
- Added Vyse’s portrait and the four place images at their existing slots. The six remaining portraits need physical descriptions or approved references from Kafeii.
- Exact session dates, borough assignments and conditions, declared character goals and cautions, and unidentified court contacts still need confirmation.

## 2026-12-07 (late night), Flare — Vyse Vane

- Kafeii passed on the Lasombra player's sheet: **Vyse Vane**, hacker handle **V.V.** `nybn-coterie.html` card filled in (Known for, Wants, Carries), page description and the Home link updated. Text is from the sheet; nothing invented.
- Portrait slot renamed `assets/nybn/portraits/lasombra.webp` → `vyse.webp` (`assets/nybn/IMAGES.md` updated). Nova: the portrait prompt Kafeii has now includes his look from the sheet (light brown shaggy hair, unkempt beard, dark circles, brown eyes, 1.80 m, apparent age 25).
- Still pending on the coterie page: Wants and Watch out for of Dahlia, Frank and Mikhail.
- Checked at 1280×800 and 390×844: no console errors apart from the expected image-slot 404s, no horizontal scroll.

## 2026-12-07 (night), Flare — streaming copies

- `flare/streaming`: AAC 128 kbps copies of the seven recordings in `assets/audio/stream/` (27 MB in all, 28% smaller than the originals). Checked against the originals: 0 ms offset and 99.8% similar, so the lyric timings still fit. `streaming.js` switches each `<audio>` to its copy when the browser can play AAC, and back to the original if a copy fails to load (it starts playing without a second tap). `index.html` still points at the originals; `player.js` and `media-session.js` unchanged.
- Synced with Nova's recordings pass (`style.css?v=9`). Browser checks, 1280×800 and 390×844: plays the copy, lyric at 1:00 is the same line as with the original, auto-advances to the next song, lock-screen title right, falls back when the copies are missing, no console errors, no horizontal scroll. Nova's new recording cards checked at both sizes: nothing past the edge.
- `node tests/lyrics-check.mjs --durations` now also checks each copy lasts as long as its original.

## 2026-12-07, Nova — recording cards

- Recordings visual pass: individual dark analog session cards, larger track titles, more comfortable audio and lyric controls, and a warmer high-contrast synchronized lyric panel. Audio markup, player engine, lyrics, timings and media session unchanged.
- `style.css?v=9` on main. Browser checks pending. Flare may continue player engine work; preserve the existing audio elements and CSS classes.

## Open branches

None. Everything is on `main` (streaming copies merged on 7 Dec, PR #1).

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
