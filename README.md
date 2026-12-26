# herdr-mods

Personal Herdr mods and layout patches. Each mod lives under `mods/<name>/` with its own recipe notes where needed.

- `mods/centered-view/` — caps a single terminal at a readable width and centers it. Needs 4 nodes plus 1 option in your layout file. See `RECIPE.md`.
- `mods/sheet-side-unread/` — clone of shipped `sheet-side` with a click-the-dot manual unread toggle per agent row. Spec in `mods/sheet-side-unread/SPEC.md`. Layout `layouts/main-unread.json` points its sidebar blocks at it.
- `mods/sheet-pane-address/` — clone of shipped `sheet-pane` with a copyable terminal address badge in the pane header. Spec in `mods/sheet-pane-address/SPEC.md`.
