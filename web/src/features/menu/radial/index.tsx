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
import { radialLabel } from "../../../solrp/radialLabels";
import s from "./radial.module.css";

const PAGE_ITEMS = 6;

// Geometry in the 360 x 360 SVG box: ring from R_IN to R_OUT, a straight gap of GAP between
// segments, the hub inside.
const SIZE = 360;
const C = SIZE / 2;
const R_OUT = 170;
const R_IN = 74;
const R_HUB = 64;
const GAP = 4;
const R_LABEL = (R_OUT + R_IN) / 2;

const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (r: number, deg: number) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))];

// Corner points of segment `index` of `count` (the first one centred at the top, clockwise),
// and its bounding box, sampled along the outer arc.
function segmentGeometry(index: number, count: number) {
  const span = 360 / count;
  const mid = -90 + index * span;
  const dOut = (Math.asin(GAP / R_OUT) * 180) / Math.PI;
  const dIn = (Math.asin(GAP / R_IN) * 180) / Math.PI;
  const a1 = mid - span / 2 + dOut;
  const a2 = mid + span / 2 - dOut;
  const corners = [point(R_OUT, a1), point(R_OUT, a2), point(R_IN, mid + span / 2 - dIn), point(R_IN, mid - span / 2 + dIn)];
  const samples = [...corners];
  for (let i = 1; i < 16; i++) samples.push(point(R_OUT, a1 + ((a2 - a1) * i) / 16));
  const xs = samples.map((p) => p[0]);
  const ys = samples.map((p) => p[1]);
  const box = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  return { corners, large: span > 180 ? 1 : 0, box };
}

// SVG path of the segment. With `box`, the path is in that box's 0..1 units (for a clipPath
// with objectBoundingBox units on an element covering exactly that box).
function segmentPath(index: number, count: number, box?: { x: number; y: number; w: number; h: number }) {
  const { corners, large } = segmentGeometry(index, count);
  const fx = (v: number) => (box ? (v - box.x) / box.w : v).toFixed(4);
  const fy = (v: number) => (box ? (v - box.y) / box.h : v).toFixed(4);
  const [[x1, y1], [x2, y2], [x3, y3], [x4, y4]] = corners;
  const ro = box ? `${(R_OUT / box.w).toFixed(4)} ${(R_OUT / box.h).toFixed(4)}` : `${R_OUT} ${R_OUT}`;
  const ri = box ? `${(R_IN / box.w).toFixed(4)} ${(R_IN / box.h).toFixed(4)}` : `${R_IN} ${R_IN}`;
  return (
    `M${fx(x1)} ${fy(y1)} A${ro} 0 ${large} 1 ${fx(x2)} ${fy(y2)} ` +
    `L${fx(x3)} ${fy(y3)} A${ri} 0 ${large} 0 ${fx(x4)} ${fy(y4)} Z`
  );
}

const RadialMenu: React.FC = () => {
  const { locale } = useLocales();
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
  }, [menu.items, menu.page]);

  useNuiEvent("openRadialMenu", async (data: { items: RadialMenuItem[]; sub?: boolean; option?: string } | false) => {
    if (!data) return setVisible(false);
    let initialPage = 1;
    if (data.option) {
      data.items.findIndex(
        (item, index) => item.menu == data.option && (initialPage = Math.floor(index / PAGE_ITEMS) + 1),
      );
    }
    setMenu({ ...data, page: initialPage });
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
  const selBox = hovered !== null ? segmentGeometry(hovered, count).box : undefined;
  const pct = (v: number) => `${(v / SIZE) * 100}%`;

  const onHubClick = async () => {
    if (menu.page > 1) await changePage();
    else if (menu.sub) fetchNui("radialBack");
    else {
      setVisible(false);
      fetchNui("radialClose");
    }
  };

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
                {hovered !== null && selBox && <path d={segmentPath(hovered, count, selBox)} />}
              </clipPath>
            </defs>
            {menuItems.map((item, index) => (
              <path
                key={index}
                d={segmentPath(index, count)}
                className={s.segment}
                onMouseEnter={() => setHovered(index)}
                onClick={async () => {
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
            <circle cx={C} cy={C} r={R_HUB} className={s.hub} style={{ pointerEvents: "auto" }} onClick={onHubClick} onMouseEnter={() => setHovered(null)} />
          </svg>
          {menuItems.map((item, index) => {
            const [x, y] = point(R_LABEL, -90 + (index * 360) / count);
            return (
              <div
                key={index}
                className={`${s.label} ${hovered === index ? s.on : ""}`}
                style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
              >
                <ItemIcon icon={item.icon} className={s.icon} />
                <span>{radialLabel(item.label)}</span>
              </div>
            );
          })}
          <div className={s.hubText}>
            {selected ? (
              <span className={s.hubTitle}>{radialLabel(selected.label)}</span>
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
            <span className={`key ${s.smallKey}`}>Bal klikk</span>Kiválaszt
          </span>
          {canGoBack && (
            <span className={s.hint}>
              <span className={`key ${s.smallKey}`}>Jobb klikk</span>Vissza
            </span>
          )}
        </div>
      </ScaleFade>
    </div>
  );
};

export default RadialMenu;
