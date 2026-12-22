// The notices in the Játékmenü look (rp-szerver design/DESIGN.md 11.12): a picture or a sign on the color of what it means, a title and
// a line. Top right under the money. The newest is on top and the older ones slide down; four at once, the rest wait.
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "framer-motion";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import type { NotificationProps } from "../../typings";
import { ItemIcon } from "../../solrp/ItemIcon";
import { noticeLook, TONE_SIGN, type Tone } from "../../solrp/notices";
import { calm } from "../../solrp/useStyle";
import { Icon } from "../../solrp/Icon";
import s from "./Stack.module.css";

const DEFAULT_MS = 4500;
const SHOWN = 4;
const WAITING = 6; // a burst must not keep the corner busy for minutes

interface Item extends NotificationProps {
  key: number;
  turn: number; // grows when the same id comes again: it stays where it is, and its time starts again
  tone: Tone;
}

let nextKey = 1;
const toneOf = (type?: string): Tone => (type === "success" || type === "error" || type === "warning" ? type : "info");

function Notice({ item, onDone }: { item: Item; onDone: (key: number) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDone(item.key), item.duration || DEFAULT_MS);
    return () => window.clearTimeout(timer);
  }, [item.key, item.turn, item.duration, onDone]);

  const { src, kind } = noticeLook(item.icon, item.tone, item.value);
  return (
    <div className={`${s.notice} ${s[kind]}`} role={item.tone === "error" ? "alert" : "status"}>
      <span className={s.sign}>
        {src ? <img src={src} alt="" /> : item.icon ? <ItemIcon icon={item.icon} /> : <Icon name={TONE_SIGN[item.tone]} />}
      </span>
      <span className={s.text}>
        {item.title && <b className={s.title}>{item.title}</b>}
        {item.description && <ReactMarkdown className={item.title ? s.line : `${s.line} ${s.alone}`}>{item.description}</ReactMarkdown>}
      </span>
      {item.value && <b className={`num ${s.value}`}>{item.value}</b>}
    </div>
  );
}

export function Stack() {
  const [items, setItems] = useState<Item[]>([]); // in the order they came
  const [done] = useState(() => (key: number) => setItems((all) => all.filter((item) => item.key !== key)));

  useNuiEvent<NotificationProps>("notify", (data) => {
    if (!data.title && !data.description) return;
    setItems((all) => {
      const at = data.id === undefined ? -1 : all.findIndex((item) => item.id?.toString() === data.id!.toString());
      if (at >= 0) return all.map((item, i) => (i === at ? { ...data, key: item.key, turn: item.turn + 1, tone: toneOf(data.type) } : item));
      return all.length >= SHOWN + WAITING ? all : [...all, { ...data, key: nextKey++, turn: 0, tone: toneOf(data.type) }];
    });
  });

  const still = calm();
  return (
    <div className={s.stack}>
      <AnimatePresence>
        {items.slice(0, SHOWN).reverse().map((item) => (
          <motion.div
            key={item.key}
            layout={still ? false : "position"}
            initial={{ opacity: 0, x: still ? 0 : 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: still ? 0 : 20, transition: { duration: 0.13, ease: [0.5, 0, 0.9, 0.4] } }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <Notice item={item} onDone={done} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
