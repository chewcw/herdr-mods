import { View, div } from "gpui-kit";
import { spaces, panes, layout, layoutOptions, run } from "herdr";

const WIDTHS = { Narrow: 880, Medium: 1100, Wide: 1320 };
const SPACERS = ["center-left", "center-right"];
const MARGIN = "sheet-right-margin";

function hasId(tree, id) {
  if (!tree || typeof tree !== "object") return false;
  if (tree.id === id) return true;
  const kids = tree.children;
  if (Array.isArray(kids)) return kids.some((k) => hasId(k, id));
  return false;
}

export default class CenteredView extends View {
  init(_props, cx) {
    this.last = null;
    cx.timer.every(500, () => this.sync());
    this.sync();
  }
  sync() {
    let mode = "full";
    let target = 0;
    try {
      const tree = layout();
      if (!hasId(tree, "sheet") || ![...SPACERS, MARGIN].every((id) => hasId(tree, id))) return;
      const width = layoutOptions().centered_width;
      const active = spaces().find((s) => s.active);
      const tab = active && active.tabs.find((t) => t.active);
      const mine = tab ? panes().filter((p) => p.tab === tab.id && p.terminal) : [];
      // A zoomed tab shows one pane, so count the zoomed pane only.
      // A zoomed tab with no zoomed terminal pane falls back to full width.
      const count = tab && tab.zoomed ? mine.filter((p) => p.zoomed).length : mine.length;
      if (Boolean(tab) && count === 1 && WIDTHS[width]) {
        mode = "center";
        target = WIDTHS[width];
      }
    } catch (_e) {
      return;
    }
    const key = mode + ":" + target;
    if (key === this.last) return;
    this.last = key;
    if (mode === "center") {
      run("layout.hide", { id: MARGIN });
      run("layout.resize", { id: "sheet", px: target });
      for (const id of SPACERS) run("layout.show", { id });
    } else {
      for (const id of SPACERS) run("layout.hide", { id });
      run("layout.show", { id: MARGIN });
      run("layout.resize", { id: "sheet", weight: 1 });
    }
  }
  render() {
    return div().id("centered-view");
  }
}
