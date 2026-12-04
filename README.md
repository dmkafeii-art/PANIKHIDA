# PANIKHIDA

The official site for PANIKHIDA. This static site includes six recordings, synchronized lyrics, and a photo gallery.

GitHub Pages serves the site from the root of the `main` branch. For a local preview, serve the repository root with a static web server.

## New York by Night: updating the chronicle

- Home (`new-york-by-night.html`): the bulletin in the hero, the current situation dossier, open leads, the favors ledger, and the session log.
- The City (`nybn-city.html`): set `data-status` on a borough card to `secure`, `contested`, `danger`, or `unknown`; the map color and the status pill follow it. Set `data-borough` on a place card to `manhattan`, `brooklyn`, `queens`, `bronx`, or `staten` to put its numbered pin on the map and list it under that borough.
- Unknown in-world facts use `<span class="redacted">unknown</span>`. Facts that are simply not written down yet use `<span class="pending">not recorded</span>`.
- Image slots and file names are listed in `assets/nybn/IMAGES.md`.
