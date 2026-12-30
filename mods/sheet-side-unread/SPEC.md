# SPEC: sheet-side-unread

Clone of Herdr's shipped `sheet-side` mod. Adds a manual read/unread
toggle to each agent row. Everything else stays identical.

## Why

Herdr flips an agent from Done to Idle the moment you look at its pane.
There is no way to flag it back. This mod lets you click the status dot
at the end of an agent row to force that row back to unread. It stays
unread until the user clicks again or the agent starts work or asks for help.

## Behavior

- One item is one agent row, the whole terminal. Helper sub-rows keep
  their live marks and are not clickable.
- Each agent row shows its terminal address as muted text. A remote
  row shows the full address with its machine prefix. The rail
  tooltip includes the address.
- Each helper sub-row shows its terminal address as muted text after
  its label. A remote helper shows the full address. An unnamed
  helper shows the address once.
- Click the status mark at the row end when the row shows an idle or
  done dot. It toggles manual unread for that agent address. The row
  click still focuses the pane. The mark click must not focus anything.
- A working spinner or a blocked "Needs you" pill is not a mark control.
  A click there only focuses the pane.
- Effective status: working and blocked always show live and clear any
  mark. Otherwise an unread mark shows Done. Otherwise the live status
  shows.
- Unread rows group and sort as Done. Their age keeps counting from the
  last real state change. A fresh agent report still outranks them.
- A mark clears when the agent reports working or blocked. Looking at
  the pane changes nothing. Clicking the mark again also clears it.
- State is app-wide for this Herdr install. It lives in the shared
  store under the key `sheet-side-unread.unread`, as a list of agent
  addresses. Toggling, clearing, or pruning a mark in one window
  changes the same list in every window. Gone terminals are pruned
  from the list. The copy that first loads the shared list seeds it
  from its old localStorage list under `unread`.
- Hovering the mark says what clicking does: "Mark unread" or
  "Mark read". The mark gets a pointer cursor.
- Rail mode rows get the same clickable mark. Priority and grouped
  modes both use the effective status.

## Out of scope

- Core done/idle logic unchanged.
- No sync between machines or installs. The shared store is this
  install's store.
- No per-turn tracking inside a session.
- No new sounds, badges, or keys.
- Shipped `sheet-side` and the `main` layout stay untouched. A layout
  clone points at this mod instead.

## Files

- `mods/sheet-side-unread/` is the mod. Made with
  `herdr-app do mod.clone`, then edited only in `agents.js`.
- `main.js` and other files are the clone output, unchanged.

## Done when

- `herdr-app check` passes on the mod.
- A layout clone uses it for the sidebar blocks. The window shows the
  list as before.
- Click an idle dot: the row shows Done with its age. Click again: back
  to Idle. Looking at the pane does not clear it. Restart keeps marks.
- Two windows on one layout show the same marks live. A mark toggled
  in one window marks it in the other. Toggling a different agent in
  the second window keeps the first mark.
