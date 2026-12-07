# DESIGN.md: the look of PANIKHIDA and New York by Night

Nova leads the visual direction; this file records what is in the code today. Update it when the look changes.

## PANIKHIDA band site (`style.css`)

Dark, analog, decadent, sensual, cinematic: black-red stage light, cream serif headlines, monospace labels, a coral accent.

| Token | Value |
| --- | --- |
| `--bg` | `#100d0e` |
| `--paper` | `#f7eae0` |
| `--muted` | `#c6ada8` |
| `--accent` | `#f69082` |
| `--line` | `#553136` |
| `--mono` | `"Courier New",monospace` |

## The New York Afterdark (`afterdark.css`)

A 2007 tabloid: cream newsprint, black type, one red.

| Token | Value |
| --- | --- |
| `--paper` | `#f7f3ea` |
| `--canvas` | `#e6dfd0` |
| `--ink` | `#211d1a` |
| `--muted` | `#686057` |
| `--rule` | `#b9b0a1` |
| `--red` | `#8c302b` |

## New York by Night (`campaign.css`)

Noir green: night-green panels, mint accent, blood red for danger, amber for warnings, a rain-and-skyline hero.

| Token | Value |
| --- | --- |
| `--night` | `#0b1110` |
| `--panel` | `#102018` |
| `--panel-2` | `#15251b` |
| `--ink` | `#e9eee7` |
| `--muted` | `#aebcaf` |
| `--line` | `#355745` |
| `--green` | `#86d3a1` |
| `--blood` | `#e0625a` |
| `--blood-deep` | `#3a1412` |
| `--amber` | `#e0b45a` |
| `--amber-deep` | `#3a2c12` |
| `--fog` | `#8d9a93` |
| `--fog-deep` | `#1b2420` |
| `--display` | `"Cormorant Garamond",Georgia,serif` |
| `--serif` | `Georgia,"Times New Roman",serif` |
| `--mono` | `"IBM Plex Mono","Courier New",monospace` |

## Type

| Family | Where |
| --- | --- |
| Cormorant Garamond 500/600, italic 500 (self-hosted) | New York by Night display type |
| IBM Plex Mono 400/500 (self-hosted) | New York by Night labels |
| Georgia and system serifs | Band site and tabloid headlines and body |
| Courier New | Band site labels |

## Marks

- Band mark: an Orthodox cross inside a diamond, drawn in CSS (`.band-mark` in `style.css`), coral `--accent`.
- Camarilla mark: `assets/camarilla.svg`, used as a CSS mask in mint green.
- Favicons in `assets/icons/` are rendered from these two marks.

## Recording cards (Nova)

Recordings visual pass: individual dark analog session cards, larger track titles, more comfortable audio and lyric controls, and a warmer high-contrast synchronized lyric panel. Audio markup, player engine, lyrics, timings and media session unchanged.
