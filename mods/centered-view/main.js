import { View, div } from "gpui-kit";
import { spaces, panes, layoutOptions, run } from "herdr";

export default class CenteredView extends View {
  init(_props, cx) {
    this.last = null;
    cx.timer.every(500, () => this.sync());
    this.sync();
  }
  sync() {
    let single = false;
    try {
      const width = layoutOptions().centered_width;
      const active = spaces().find((s) => s.active);
      const tab = active && active.tabs.find((t) => t.active);
      const count = tab ? panes().filter((p) => p.tab === tab.id && p.terminal).length : 0;
      single = Boolean(tab) && count === 1 && Boolean(width) && width !== "Off";
    } catch (_e) {
      return;
    }
    if (single !== this.last) {
      this.last = single;
      const name = single ? "layout.show" : "layout.hide";
      run(name, { id: "center-left" });
      run(name, { id: "center-right" });
    }
  }
  render() {
    return div().id("centered-view");
  }
}
