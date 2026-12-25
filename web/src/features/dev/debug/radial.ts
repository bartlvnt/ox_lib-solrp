import { debugData } from "../../../utils/debugData";
import type { RadialMenuItem } from "../../../typings";

// SolRP sample: interakciok.html "Kerek menü". "person-walking" is a Font Awesome name, to show
// that stock icons still work next to the SolRP line icons.
export const debugRadial = () => {
  debugData<{ items: RadialMenuItem[]; sub?: boolean }>([
    {
      action: "openRadialMenu",
      data: {
        items: [
          { icon: "car", label: "Jármű", menu: "vehicle", inside: ["Motor", "Ajtók", "Lámpa", "Ülések"] },
          { icon: "wrench", label: "Munka" },
          { icon: "invoice", label: "Számla" },
          { icon: "box", label: "Leltár" },
          { icon: "person-running", label: "Animációk" },
          { icon: "walkie-talkie", label: "Rádió" },
          { icon: "id-card", label: "Irataim" },
          { icon: "key", label: "Kulcsok" },
        ],
      },
    },
  ]);
};

// A submenu with more items than fit: the last slot becomes "Tovább...".
export const debugRadialSub = () => {
  debugData<{ items: RadialMenuItem[]; sub?: boolean }>([
    {
      action: "openRadialMenu",
      data: {
        sub: true,
        items: [
          { icon: "car", label: "Motor" },
          { icon: "lock", label: "Ajtók zárása" },
          { icon: "box", label: "Csomagtartó" },
          { icon: "wrench", label: "Motorháztető" },
          { icon: "car", label: "Ablakok" },
          { icon: "car", label: "Ülés váltása" },
          { icon: "car", label: "Vészvillogó" },
          { icon: "car", label: "Belső világítás" },
          { icon: "wrench", label: "Visszafordítás" },
          { icon: "lock", label: "Vezetőoldali hátsó ajtó" },
        ],
      },
    },
  ]);
};
