// Things that came into the pockets or went out of them, in the Játékmenü look (rp-szerver docs/uj-feluletek-8.md 61.): small plates over the notices. The
// same thing again adds to its own plate; more than three things are one plate together.
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { NotificationProps } from "../../typings";
import { itemPictures } from "../../solrp/notices";
import { Icon } from "../../solrp/Icon";
import { calm } from "../../solrp/useStyle";
import s from "./Things.module.css";

export const THING_MS = 3500;
const MOST = 3;
type Got = NonNullable<NotificationProps["item"]>;
export interface Thing extends Got { key: string }

const MONEY = ["money", "black_money"];
/** "+2", "−$36" */
const amount = (one: Thing) => `${one.out ? "−" : "+"}${MONEY.includes(one.name) ? "$" : ""}${String(one.count).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}`;

/** The list after one more of them. It stands at its place, and the number grows. */
export function withThing(list: Thing[], item: Got): Thing[] {
  const count = Math.max(1, Math.round(Number(item.count) || 1)), key = `${item.out ? "-" : "+"}${item.name}:${item.label}`;
  return list.some((one) => one.key === key) ? list.map((one) => (one.key === key ? { ...one, count: one.count + count } : one)) : [...list, { ...item, count, key }];
}

function Picture({ name }: { name: string }) {
  const [tries, setTries] = useState(0);
  const src = itemPictures(name)[tries];
  return src ? <img src={src} alt="" onError={() => setTries((n) => n + 1)} /> : <span className={s.none}><Icon name="box" /></span>;
}

export function Things({ list }: { list: Thing[] }) {
  const from = calm() ? 0 : 36;
  const come = { initial: { opacity: 0, x: from }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, transition: { duration: 0.13 } }, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } };
  const [came, went] = [list.filter((one) => !one.out), list.filter((one) => one.out)];
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {list.length > MOST ? (
        <motion.div key="together" className={s.thing} role="status" {...come}>
          <span className={s.fan}>{list.slice(-MOST).map((one) => <Picture key={one.key} name={one.picture ?? one.name} />)}</span>
          {came.length > 0 && <b className={s.in}>+{came.length}</b>}
          {went.length > 0 && <b>−{went.length}</b>}
          <span>tárgy</span>
        </motion.div>
      ) : (
        list.map((one) => (
          <motion.div key={one.key} className={s.thing} role="status" {...come}>
            <Picture name={one.picture ?? one.name} />
            <b className={one.out ? "" : s.in}>{amount(one)}</b>
            <span className={s.label}>{one.label}</span>
          </motion.div>
        ))
      )}
    </AnimatePresence>
  );
}
