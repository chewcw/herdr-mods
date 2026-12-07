import { View, div } from "gpui-kit";
import { spaces, panes, layoutOptions, run } from "herdr";

export default class CenteredView extends View {
  render() {
    const width = layoutOptions().centered_width;
    const active = spaces().find((s) => s.active);
    const tab = active && active.tabs.find((t) => t.active);
    const count = tab ? panes().filter((p) => p.tab === tab.id && p.terminal).length : 0;
    const single = Boolean(tab) && count === 1 && width && width !== "Off";
    if (single !== this.last) {
      this.last = single;
      const name = single ? "layout.show" : "layout.hide";
      run(name, { id: "center-left" });
      run(name, { id: "center-right" });
    }
    return div().id("centered-view");
  }
}
