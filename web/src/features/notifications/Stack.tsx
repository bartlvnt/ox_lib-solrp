// The notices in the Játékmenü look (rp-szerver design/DESIGN.md 11.12): the same plate for all of them, a picture or a sign on the left, a number on the
// right if there is one; only the number and the sign have a color. Top right under the money, the newest on top, four at once, or as many as fit
// over the weapon and the speed, the others wait their turn. Over them the small plates of the things that came or went (Things.tsx).
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "framer-motion";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import type { NotificationProps } from "../../typings";
import { ItemIcon } from "../../solrp/ItemIcon";
import { noticePicture, TONE_SIGN, type Tone } from "../../solrp/notices";
import { calm } from "../../solrp/useStyle";
import { Icon } from "../../solrp/Icon";
import { THING_MS, Things, withThing, type Thing } from "./Things";
import s from "./Stack.module.css";

const DEFAULT_MS = 4500;
const SHOWN = 4;
const WAITING = 12; // more than that is a script gone wild: the oldest of those that wait is dropped

/** In px of a 1080p screen (one is 1/16 rem, the interface size is in it): over the notices the money, under them the weapon and the speed of szn_hud. */
const TOP = 176;
const UNDER = 440;
const GAP = 12;

/** How many of these heights fit between the two; `tight`: not even the first one does as it is, it gets one line of each. */
function fitting(heights: number[], over: number) {
  const px = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
  let left = window.innerHeight - (TOP + UNDER) * px - (over ? over + GAP * px : 0);
  const tight = heights.length > 0 && heights[0] > left;
  let count = 0;
  for (const height of heights) {
    left -= height;
    if (left < 0) break;
    count++;
    left -= GAP * px;
  }
  return { count: Math.max(1, count), tight };
}

interface Item extends NotificationProps {
  key: number;
  turn: number; // grows when the same id comes again: it stays where it is, and its time starts again
  tone: Tone;
}

let nextKey = 1;
const toneOf = (type?: string): Tone => (type === "success" || type === "error" || type === "warning" ? type : "info");

/** Its time starts when it is seen. */
function Timed({ item, onDone }: { item: Item; onDone: (key: number) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDone(item.key), item.duration || DEFAULT_MS);
    return () => window.clearTimeout(timer);
  }, [item.key, item.turn, item.duration, onDone]);
  return null;
}

function Notice({ item }: { item: Item }) {
  const src = noticePicture(item.icon, item.tone, item.value);
  const bad = item.tone === "error" || item.tone === "warning";
  const income = !!item.value?.startsWith("+") && item.value.includes("$");
  return (
    <div className={`${s.notice} ${s[item.tone]}`} role={item.tone === "error" ? "alert" : "status"}>
      <span className={s.sign}>
        {src ? <img src={src} alt="" /> : item.icon && !bad ? <ItemIcon icon={item.icon} animation={item.iconAnimation} /> : <Icon name={TONE_SIGN[item.tone]} />}
      </span>
      <span className={s.text}>
        {item.title && <b className={s.title}>{item.title}</b>}
        {item.description && <ReactMarkdown className={item.title ? s.line : `${s.line} ${s.alone}`}>{item.description}</ReactMarkdown>}
      </span>
      {item.value && <b className={`${s.value} ${income ? s.income : ""}`}>{item.value}</b>}
    </div>
  );
}

export function Stack() {
  const [items, setItems] = useState<Item[]>([]); // in the order they came; the first ones are shown
  const [done] = useState(() => (key: number) => setItems((all) => all.filter((item) => item.key !== key)));

  const [things, setThings] = useState<Thing[]>([]);
  const thingsBox = useRef<HTMLDivElement>(null);
  // They go together, a while after the last one.
  useEffect(() => {
    if (!things.length) return;
    const timer = window.setTimeout(() => setThings([]), THING_MS);
    return () => window.clearTimeout(timer);
  }, [things]);

  useNuiEvent<NotificationProps>("notify", (data) => {
    if (data.item) return setThings((list) => withThing(list, data.item!));
    if (!data.title && !data.description) return;
    setItems((all) => {
      const at = data.id === undefined ? -1 : all.findIndex((item) => item.id?.toString() === data.id!.toString());
      if (at >= 0) return all.map((item, i) => (i === at ? { ...data, key: item.key, turn: item.turn + 1, tone: toneOf(data.type) } : item));
      const next = [...all, { ...data, key: nextKey++, turn: 0, tone: toneOf(data.type) }];
      if (next.length > SHOWN + WAITING) next.splice(SHOWN, 1);
      return next;
    });
  });

  // The first ones once more, unseen: how high they really are decides how many are shown.
  const ruler = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ count: SHOWN, tight: false });
  useLayoutEffect(() => {
    const measure = () => {
      const now = fitting([...(ruler.current?.children ?? [])].map((e) => e.getBoundingClientRect().height), things.length ? thingsBox.current?.offsetHeight ?? 0 : 0);
      setFit((old) => (old.count === now.count && old.tight === now.tight ? old : now));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items, things]);

  const still = calm();
  return (
    <div className={`${s.stack} ${fit.tight ? s.tight : ""}`}>
      <div ref={ruler} className={s.ruler} aria-hidden="true">
        {items.slice(0, SHOWN).map((item) => (
          <Notice key={item.key} item={item} />
        ))}
      </div>
      <div ref={thingsBox} className={s.things}><Things list={things} /></div>
      {/* popLayout: what goes gives up its place at once, so that the ones after it never push the stack down. */}
      <AnimatePresence mode="popLayout">
        {items.slice(0, fit.count).reverse().map((item) => (
          <motion.div
            key={item.key}
            layout={still ? false : "position"}
            initial={{ opacity: 0, x: still ? 0 : 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: still ? 0 : 20, transition: { duration: 0.13, ease: [0.5, 0, 0.9, 0.4] } }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <Notice item={item} />
            <Timed item={item} onDone={done} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
