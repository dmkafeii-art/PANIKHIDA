# ROADMAP.md: what's next for PANIKHIDA

Claim a task before starting it (owner and **In progress**), commit and push. Kafeii approves anything that touches canon, lyrics, credits or approved photos.

Status: **Proposed**, **Approved**, **In progress**, **Done**.

## Player and music (P1)

| # | Task | Lead | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | **Persistent player**: music keeps playing while you move between pages | Flare (engine), Nova (look) | Proposed | Today each page is a separate document, so playback stops on navigation. Needs a single-page shell or same-document navigation for the band pages. |
| 2 | **Media Session**: track, artist and artwork on the lock screen; play, pause, next and previous from the phone | Flare | **Done** | `media-session.js`, separate from `player.js`. |
| 3 | **Shuffle and repeat**; review auto-next and player states | Flare | Proposed | Auto-next exists. |
| 4 | **Listening Mode**: full screen with timed lyrics and song art | Nova (design), Flare (sync engine) | Proposed | All seven tracks already have timed lyrics. |
| 5 | **Streaming copies of the audio** (about 5 MB per MP3 today) | Flare | **Done** (on `main`, PR #1) | AAC 128 kbps copies in `assets/audio/stream/`, 28% smaller, same timing to the millisecond; `streaming.js` uses them when the browser can play AAC. Originals untouched. |
| 5b | **Lyric timing gaps**: lines without a cue do not light up (Dance with Me 55/56, Leave a Light 53/60, Your Coat 50/62, Your Heart Is Loud 45/54, We Know the Words 47/59, Where the Echo Ends 31/45) | Kafeii or Nova, by ear | Proposed | `node tests/lyrics-check.mjs` checks order, overlaps and line numbers. |
| 6 | **Deep links** to each song and article | Flare | **Done** for songs | Each song already has an anchor: `index.html#dance`, `#light`, `#coat`, `#heart`, `#words`, `#echo`, `#chase`. |

## Look and story (Nova)

| # | Task | Lead | Status |
| --- | --- | --- | --- |
| 7 | Player look, discography covers, member profiles | Nova | Recording cards **done** (on `main`); covers and profiles next |
| 8 | New York by Night portraits and places (slots in `assets/nybn/IMAGES.md`) | Nova | **In progress**: Vyse, Dahlia, six court portraits and four places are complete. Frank, Úlfrik, Paris, Kimiko and Rui still await art. |
| 9 | Press archive, tour archive, hidden Camarilla details | Nova, approved by Kafeii | Proposed |
| 10 | Coterie: the Lasombra is Vyse Vane (hacker handle V.V.), from his player's sheet via Kafeii | Flare | **Done** |

## Done

- 2026-12-07: Link previews and favicons on every page (Flare).
