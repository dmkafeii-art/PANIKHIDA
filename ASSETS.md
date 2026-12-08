# ASSETS.md: images, audio and fonts

Approved photos are not regenerated or replaced without Kafeii's approval. Add every new file here in the same commit.

| Folder | What | Notes |
| --- | --- | --- |
| `assets/rodion.webp` | Hero photo of Rodion | Band site and *Afterdark* |
| `assets/gallery/` | 12 approved gallery photos | Rotating gallery on the band site |
| `assets/nybn/` | New York by Night portraits and places | Slots and sizes in `assets/nybn/IMAGES.md`; empty slots show initials or a placeholder (and a 404 in the console until filled) |
| `assets/nybn/portraits/vyse.webp` | Vyse Vane at his laptop | 4:5 · Coterie |
| `assets/nybn/portraits/dahlia.webp` | Dahlia on a subway platform | 4:5 · Coterie |
| `assets/nybn/portraits/{ansel,ramses,ratbag,angel,tusk,marin}.webp` | Five Primogen and Sheriff Tusk | 4:5 · Court |
| `assets/nybn/places/{plantinta,hangar,refuge,yakuza-night}.webp` | The four places in play | 16:9 · The City |
| `assets/camarilla.svg` | Camarilla mark | Used as a CSS mask |
| `assets/audio/` | Seven original MP3 recordings, 4.5 to 6.1 MB each | Originals: never replace. Streaming copies go next to them. |
| `assets/audio/stream/` | Streaming copies of the seven recordings: AAC 128 kbps `.m4a`, cover art removed, 3.1 to 4.2 MB each | Made from the originals with `ffmpeg -i X.mp3 -map 0:a -c:a aac -b:a 128k -movflags +faststart stream/X.m4a`. Remake a copy whenever its original changes; `node tests/lyrics-check.mjs --durations` checks they match. |
| `assets/fonts/` | Cormorant Garamond, IBM Plex Mono (SIL Open Font License, licences included) | New York by Night |
| `assets/og/` | Link previews, 1200×630 JPEG, captured from each site's hero | `panikhida.jpg`, `new-york-by-night.jpg`, `afterdark.jpg` (Flare, 2026-12-07) |
| `assets/icons/` | Favicons, 32 and 180 px PNG, rendered from the band mark and the Camarilla mark | Flare, 2026-12-07 |

Duplicate check (2026-12-07): no duplicate files, no unused images, no images over 600 KB.
