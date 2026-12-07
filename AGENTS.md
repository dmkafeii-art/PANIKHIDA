# AGENTS.md: how to work on PANIKHIDA

Shared instructions for **Nova** (ChatGPT) and **Flare** (Claude). Read this file and `HANDOFF.md` before you change anything.

## The project

Two sites in one repository, published by GitHub Pages from `main` at https://dmkafeii-art.github.io/PANIKHIDA/:

- **PANIKHIDA** (`index.html`, `afterdark*.html`): a goth, underground, industrial band from New York in 2007, inside the world of *Vampire: The Masquerade*. Seven recordings with timed lyrics, the band, news and a gallery. *The New York Afterdark* pages are an in-universe tabloid.
- **New York by Night** (`new-york-by-night.html`, `nybn-*.html`): Kafeii's Camarilla chronicle set in New York, 2007.

## Team and roles

| Who | Role | Leads |
| --- | --- | --- |
| **Kafeii** | Project Owner & Creative Authority | Vision, canon and final approval |
| **Nova** (ChatGPT) | Creative Director & Product Designer | Art, player look, Listening Mode, profiles, photos, Camarilla narrative |
| **Flare** (Claude) | Technical Lead & Software Architect | Player engine, lyric sync, Media Session, audio delivery, galleries, deep links, testing |

Roles are specialisations, not limits. Priority when in doubt: Kafeii's instructions, canon, function and stability, visual identity, user experience, performance, Modern Web Guidance.

## Before you start

1. `git fetch origin` and check open branches (`git ls-remote --heads origin`). Rebase on top of `main` if it moved.
2. Read `HANDOFF.md`, claim your task in `ROADMAP.md`, commit and push the claim.
3. If the other assistant is touching the same files, work in a `nova/…` or `flare/…` branch and test-merge before merging.
4. When you stop, update `HANDOFF.md`.

## Rules

- **Never force-push `main`.** Small commits, clear messages, a `CHANGELOG.md` line for every visible change.
- **Do not change lyrics, credits, band members or story text** without Kafeii's approval. Canon rules are in `CANON.md`.
- **Do not replace or regenerate approved photos.** New images go in `ASSETS.md` (and `assets/nybn/IMAGES.md` for the chronicle).
- **Keep original audio files.** Optimised copies for streaming go next to them, never instead of them.
- **No frameworks, no build step, no new dependencies** without Kafeii's approval.

## Where things live

| File | What |
| --- | --- |
| `index.html`, `style.css` | Band site |
| `player.js` | Audio player: one track at a time, auto-advance, lyric highlighting |
| `streaming.js` | Plays the lighter copies in `assets/audio/stream/` when the browser can play AAC; falls back to the original MP3. `index.html` keeps pointing at the originals. |
| `media-session.js` | Lock-screen, headset and car controls (Media Session API); reads the same `<audio>` elements |
| `tests/lyrics-check.mjs` | Lyric timing check: `node tests/lyrics-check.mjs` (add `--durations` to compare with the MP3 lengths; needs ffprobe) |
| `lyrics-timing.js` | Lyric cues per track: `[start seconds, line index, end seconds]` |
| `gallery.js`, `assets/gallery/` | Rotating photo gallery |
| `afterdark.html`, `afterdark-plantinta.html`, `afterdark.css` | *The New York Afterdark* tabloid |
| `new-york-by-night.html`, `nybn-*.html`, `campaign.css`, `nybn-city.js` | New York by Night chronicle |
| `assets/og/`, `assets/icons/` | Link previews (1200×630) and favicons |

How to update the chronicle (borough status, places, redactions) is in `README.md`.

## Test before you push

At 1280×800 and 390×844: no console errors other than the expected 404s for image slots still waiting for art (`assets/nybn/IMAGES.md`); every recording plays and advances to the next; lyrics highlight in time; the gallery rotates; no horizontal scroll on mobile; every internal link opens.
