# Centered view

A clone of Herdr's main layout that caps a single terminal at a readable width and centers it. Split tabs keep full width. The width is a setting with Off, Narrow, Medium, and Wide steps. ![Centered view](preview.png)

## What you see

The same main window: spaces sidebar on the left, tabs on top, one terminal in the middle. When the shown tab holds one terminal, empty margins appear left and right of it and the terminal sits centered at the picked width. When you split the tab, the margins close and both panes use the full width again.

## How it behaves

- One terminal pane in the active tab centers at the picked width. Default is Medium, 1100 px.
- Two or more panes in the active tab use the full width. No margins.
- Narrow is 880 px, Wide is 1320 px, Off turns centering off and the layout acts like main.
- The Files or Changes panel does not block centering. The terminal centers inside the space left for the tab.
- A narrow window below the target width shows no margins. Nothing overflows.
- Change the width in Settings and Look while the centered layout is shown. It applies at once.

## Built from

- Layout file `layouts/centered.json`. A clone of `main` with two empty spacer rows, `center-left` and `center-right`, around the `sheet` row, plus a root `options` entry `centered_width` with `set` patches that size the `main` tab block to 880, 1100, or 1320 px.
- Mod `mods/centered-view/`. A watcher with no UI, loaded as a hidden block named `centered-watcher` in the layout. Every 500 ms it reads `spaces()` for the active tab, counts its terminal panes with `panes()`, reads `layoutOptions().centered_width`, and calls `layout.show` or `layout.hide` for both spacers. It calls only when the answer changes.
- No programs run, no network use, no files read outside its own folder.

## Watch out

- The watcher polls on a 500 ms timer because commands issued during `render()` never take effect. The host block must stay visible. A hidden block never starts its copy, and centering silently stops.
- Deploy with `cp` plus `touch` on the copied files. Replacing the mod folder with `rm` plus `cp` does not hot reload the running copy. Touching the files does.
- A fresh checkout starts with no saved choice, so the first run uses Medium. A saved Off choice survives updates and looks like centering is broken. Check Settings and Look first.
- Do not rename the `sheet`, `center-left`, `center-right`, or `sheet-right-margin` ids. The mod drives them by id. The pane gaps option keeps working because those ids stay.
- Only the active tab is watched. Background tabs are untouched.

## Done when

- `herdr-app check mods/centered-view` passes with no errors.
- One pane centers at the Medium width, split right hides the margins, closing the split brings them back.
- Narrow, Medium, Wide, and Off each apply from Settings and Look.
- A window narrower than the target shows no margins and no overflow.
