// SolRP: ox_lib's radial menu as the "Kerek menü" (design/mockups/interakciok.html).
// The paging, the NUI callbacks and the right-click back are ox_lib's; only the drawing is new.
import { useEffect, useState } from "react";
import { useNuiEvent } from "../../../hooks/useNuiEvent";
import { fetchNui } from "../../../utils/fetchNui";
import ScaleFade from "../../../transitions/ScaleFade";
import type { RadialMenuItem } from "../../../typings";
import { useLocales } from "../../../providers/LocaleProvider";
import { ItemIcon } from "../../../solrp/ItemIcon";
import { Icon } from "../../../solrp/Icon";
import { radialIcon, radialLabel } from "../../../solrp/radialLabels";
import { useStyle } from "../../../solrp/useStyle";
import { play } from "../../../solrp/sounds";
import s from "./radial.module.css";

// Geometry in the 360 x 360 SVG box: a ring, the gap between its segments (straight: `gap`, or as an angle: `turn`), the hub inside, how far the
// chosen one stands out, and how many fit on a page. One for each style.
const SIZE = 360;
const C = SIZE / 2;
interface Rings { out: number; in: number; hub: number; gap: number; turn?: number; push: number; items: number }
const SOLRP: Rings = { out: 170, in: 74, hub: 64, gap: 4, push: 0, items: 6 };
// 848 px wide at 1080p (radial.module.css): 412, 178, 164 and 12 px there.
const JATEKMENU: Rings = { out: 174.9, in: 75.6, hub: 69.6, gap: 0, turn: 1.1, push: 5.1, items: 8 };

/** On which page item `index` of `n` is: a page that is not the last gives its last place to "more", so the next one starts one earlier. */
const pageOf = (index: number, n: number, size: number) =>
  n <= size ? 1 : Math.min(Math.floor(index / (size - 1)) + 1, Math.ceil((n - size) / (size - 1)) + 1);

/** "Motor, ajtók, lámpa": a line about what is chosen, from the script or from the names in its submenu. */
const about = (item: RadialMenuItem) =>
  item.description || item.inside?.map((label, i) => (i ? radialLabel(label).toLocaleLowerCase("hu") : radialLabel(label))).join(", ");

const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (r: number, deg: number) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))];

// Corner points of segment `index` of `count` (the first one centred at the top, clockwise),
// and its bounding box, sampled along the outer arc.
function segmentGeometry(r: Rings, index: number, count: number) {
  const span = 360 / count;
  const mid = -90 + index * span;
  const dOut = r.turn ?? (Math.asin(r.gap / r.out) * 180) / Math.PI;
  const dIn = r.turn ?? (Math.asin(r.gap / r.in) * 180) / Math.PI;
  const a1 = mid - span / 2 + dOut;
  const a2 = mid + span / 2 - dOut;
  const corners = [point(r.out, a1), point(r.out, a2), point(r.in, mid + span / 2 - dIn), point(r.in, mid - span / 2 + dIn)];
  const samples = [...corners];
  for (let i = 1; i < 16; i++) samples.push(point(r.out, a1 + ((a2 - a1) * i) / 16));
  const xs = samples.map((p) => p[0]);
  const ys = samples.map((p) => p[1]);
  const box = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  return { corners, large: span > 180 ? 1 : 0, box };
}

// SVG path of the segment. With `box`, the path is in that box's 0..1 units (for a clipPath
// with objectBoundingBox units on an element covering exactly that box).
function segmentPath(r: Rings, index: number, count: number, box?: { x: number; y: number; w: number; h: number }) {
  const { corners, large } = segmentGeometry(r, index, count);
  const fx = (v: number) => (box ? (v - box.x) / box.w : v).toFixed(4);
  const fy = (v: number) => (box ? (v - box.y) / box.h : v).toFixed(4);
  const [[x1, y1], [x2, y2], [x3, y3], [x4, y4]] = corners;
  const ro = box ? `${(r.out / box.w).toFixed(4)} ${(r.out / box.h).toFixed(4)}` : `${r.out} ${r.out}`;
  const ri = box ? `${(r.in / box.w).toFixed(4)} ${(r.in / box.h).toFixed(4)}` : `${r.in} ${r.in}`;
  return (
    `M${fx(x1)} ${fy(y1)} A${ro} 0 ${large} 1 ${fx(x2)} ${fy(y2)} ` +
    `L${fx(x3)} ${fy(y3)} A${ri} 0 ${large} 0 ${fx(x4)} ${fy(y4)} Z`
  );
}

const RadialMenu: React.FC = () => {
  const { locale } = useLocales();
  const lebego = useStyle() === "lebego";
  const r = lebego ? JATEKMENU : SOLRP;
  const PAGE_ITEMS = r.items;
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [menuItems, setMenuItems] = useState<RadialMenuItem[]>([]);
  const [menu, setMenu] = useState<{ items: RadialMenuItem[]; sub?: boolean; page: number }>({
    items: [],
    sub: false,
    page: 1,
  });

  const changePage = async (increment?: boolean) => {
    setVisible(false);

    const didTransition: boolean = await fetchNui("radialTransition");

    if (!didTransition) return;

    setVisible(true);
    setMenu({ ...menu, page: increment ? menu.page + 1 : menu.page - 1 });
  };

  useEffect(() => {
    if (menu.items.length <= PAGE_ITEMS) return setMenuItems(menu.items);
    const items = menu.items.slice(
      PAGE_ITEMS * (menu.page - 1) - (menu.page - 1),
      PAGE_ITEMS * menu.page - menu.page + 1,
    );
    if (PAGE_ITEMS * menu.page - menu.page + 1 < menu.items.length) {
      items[items.length - 1] = { icon: "ellipsis-h", label: locale.ui.more, isMore: true };
    }
    setMenuItems(items);
  }, [menu.items, menu.page, PAGE_ITEMS]);

  useNuiEvent("openRadialMenu", async (data: { items: RadialMenuItem[]; sub?: boolean; option?: string } | false) => {
    if (!data) return setVisible(false);
    let initialPage = 1;
    if (data.option) {
      const index = data.items.findIndex((item) => item.menu == data.option);
      if (index >= 0) initialPage = pageOf(index, data.items.length, PAGE_ITEMS);
    }
    setMenu({ ...data, page: initialPage });
    if (!data.sub) play("ui_open");
    setVisible(true);
  });

  useNuiEvent("refreshItems", (data: RadialMenuItem[]) => {
    setMenu({ ...menu, items: data });
  });

  // A new page or submenu starts with nothing selected.
  useEffect(() => setHovered(null), [menuItems]);

  const count = Math.max(menuItems.length, 3);
  const canGoBack = menu.page > 1 || !!menu.sub;
  const selected = hovered !== null ? menuItems[hovered] : undefined;
  // The gradient layer covers only the selected segment's box, so it runs across that segment.
  const chosen = { ...r, out: r.out + r.push };
  const selBox = hovered !== null ? segmentGeometry(chosen, hovered, count).box : undefined;
  const pct = (v: number) => `${(v / SIZE) * 100}%`;

  const close = () => {
    setVisible(false);
    fetchNui("radialClose");
  };
  const onHubClick = async () => {
    if (menu.page > 1) await changePage();
    else if (menu.sub) fetchNui("radialBack");
    else close();
  };

  // Esc closes it from any page or submenu.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Escape" && !e.repeat) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  const title = selected ? radialLabel(selected.label) : "";
  const line = selected && lebego ? about(selected) : undefined;

  return (
    <div
      className={s.wrapper}
      onContextMenu={async () => {
        if (menu.page > 1) await changePage();
        else if (menu.sub) fetchNui("radialBack");
      }}
    >
      <ScaleFade visible={visible}>
        <div className={s.box} onMouseLeave={() => setHovered(null)}>
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`}>
            <defs>
              <clipPath id="solrp-radial-selected" clipPathUnits="objectBoundingBox">
                {hovered !== null && selBox && <path d={segmentPath(chosen, hovered, count, selBox)} />}
              </clipPath>
            </defs>
            {menuItems.map((item, index) => (
              <path
                key={index}
                d={segmentPath(r, index, count)}
                className={s.segment}
                onMouseEnter={() => {
                  setHovered(index);
                  play("ui_select");
                }}
                onClick={async () => {
                  play("ui_click");
                  const clickIndex = menu.page === 1 ? index : PAGE_ITEMS * (menu.page - 1) - (menu.page - 1) + index;
                  if (!item.isMore) fetchNui("radialClick", clickIndex);
                  else await changePage(true);
                }}
              />
            ))}
          </svg>
          {selBox && (
            <div className={s.glow}>
              <div
                className={s.fill}
                style={{
                  left: pct(selBox.x),
                  top: pct(selBox.y),
                  width: pct(selBox.w),
                  height: pct(selBox.h),
                  clipPath: "url(#solrp-radial-selected)",
                }}
              />
            </div>
          )}
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ pointerEvents: "none" }}>
            <circle cx={C} cy={C} r={r.hub} className={s.hub} style={{ pointerEvents: "auto" }} onClick={onHubClick} onMouseEnter={() => setHovered(null)} />
          </svg>
          {menuItems.map((item, index) => {
            const [x, y] = point((r.out + r.in) / 2, -90 + (index * 360) / count);
            return (
              <div
                key={index}
                className={`${s.label} ${hovered === index ? s.on : ""}`}
                style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
              >
                <ItemIcon icon={lebego ? radialIcon(item.icon) : item.icon} className={s.icon} />
                <span>{radialLabel(item.label)}</span>
              </div>
            );
          })}
          <div className={s.hubText}>
            {selected ? (
              <>
                <span className={`${s.hubTitle} ${title.length > 14 ? s.long : title.length > 8 ? s.medium : ""}`}>{title}</span>
                {line && <span className={s.hubLine}>{line}</span>}
              </>
            ) : (
              <>
                <Icon name={canGoBack ? "chevron-left" : "close"} className={s.hubIcon} />
                <span className={s.hubSub}>{canGoBack ? "Vissza" : locale.ui.close}</span>
              </>
            )}
          </div>
        </div>
        <div className={s.hints}>
          <span className={s.hint}>
            <span className={`key ${s.smallKey}`}>{lebego ? "Kattintás" : "Bal klikk"}</span>{lebego ? "Kiválasztom" : "Kiválaszt"}
          </span>
          {canGoBack && (
            <span className={s.hint}>
              <span className={`key ${s.smallKey}`}>Jobb klikk</span>Vissza
            </span>
          )}
          {lebego && (
            <span className={s.hint}>
              <span className={`key ${s.smallKey}`}>Esc</span>Bezárom
            </span>
          )}
        </div>
      </ScaleFade>
    </div>
  );
};

export default RadialMenu;
