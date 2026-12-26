# SPEC: sheet-pane-address

Clone of Herdr's shipped `sheet-pane` mod. Adds the terminal
address to the pane header. Everything else stays identical.

## Why

The pane header shows the program name, the folder, and the
branch. It never shows the terminal address, such as `t58` here
or `vps/t58` on another machine. The address is the name another
agent needs to read, send to, or wait on that terminal. Today
getting it means running a command. This mod puts the full
address in the header, ready to copy with one click.

## Behavior

- The label order stays as in shipped `sheet-pane`. A
  `pane.rename` name wins first. Then the agent or shell program
  name. Then the program title, unless the title is only the
  terminal address. Then the program name.
- An address badge sits after the folder text and before the
  status icons. It shows `p.terminal` in full, including the
  machine prefix on a remote pane.
- Mod panes have no terminal. They show no badge.
- Clicking the badge copies the full address to the clipboard
  and posts an "Address copied" toast with the address in the
  body. The click does not focus the pane. A click anywhere
  else in the header still focuses the pane, as before.
- The badge never shrinks. In a narrow pane the folder text
  truncates first and the badge stays fully visible.
- The badge uses the header theme value `t`, so it follows the
  program background ink when `program_background` is on.
- Split, zoom, and close buttons on hover stay unchanged. The
  git branch next to the folder stays. The Zoomed chip stays.

## Out of scope

- No install of the `terminal-ids` or `terminal-name` mods.
  Only the badge code carries over, adapted to this header.
- No change to the agents sidebar. No addresses there.
- Shipped `sheet-pane` and the shipped `main` layout stay
  untouched. Layout clones point at this mod instead.
- No upstream pull request to `herdrdev/herdr-app`.
- No rename of terminals or panes. No new keys or sounds.

## Files

- `mods/sheet-pane-address/` is the mod. Made with
  `herdr-app do mod.clone`, then edited only in `main.js`.
  All other clone files stay unchanged.
- `~/.config/herdr-app/mods/sheet-pane-address` is a symlink
  to this folder, so repo edits go live at once.
- `layouts/main-unread.json` and `layouts/centered.json` point
  the pane header at `sheet-pane-address`. Header height 32
  and `program_background: true` stay as they are.
- `~/.config/herdr-app/layouts/centered.json` is a symlink to
  the repo file, like `main-unread.json` already is.
- `README.md` gains one line for this mod.

## Done when

- `herdr-app check` passes on `mods/sheet-pane-address`.
- `herdr-app status` shows no new layout or mod errors.
- The active layout shows the address badge in each pane
  header, and a remote pane shows the machine prefix.
- Clicking the badge puts the full address on the clipboard
  and shows the toast. The pane does not change focus.
- Branch text, the Zoomed chip, and the hover buttons render
  as before.
- `git status` shows only the files named above.
