// The frame of the context and the list menu in the Játékmenü look: at the right or the left of the darkened game a large title, the rows, and the keys
// (rp-szerver docs/uj-feluletek-8.md 62.). The rows are the menus' own.
import { ReactNode, RefObject, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../../solrp/Icon";
import { useOverflowFade } from "../../solrp/useOverflowFade";
import { calm } from "../../solrp/useStyle";
import { isIconUrl } from "../../utils/isIconUrl";
import s from "./side.module.css";

const SIZES = [92, 80, 68, 56, 46];

/** As large as it can be in two lines, without a word that is cut or a last line of one short word. */
function useFit(title: RefObject<HTMLElement>, text: string, shown: boolean) {
  useLayoutEffect(() => {
    const fit = () => {
      const el = title.current;
      if (!el) return;
      for (const size of SIZES) {
        el.style.setProperty("--fit", String(size));
        const lines = Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
        if (el.scrollWidth <= el.clientWidth + 1 && lines <= 2) return;
      }
    };
    fit();
    void document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [title, text, shown]);
}

interface Props {
  open: boolean;
  side: "left" | "right";
  title: string;
  /** Changes with what is shown: another menu comes in anew. */
  turn: number;
  list?: boolean;
  back?: () => void;
  close?: () => void;
  rows: RefObject<HTMLDivElement>;
  /** The keys at the bottom, beside those of the frame. */
  keys: ReactNode;
  facts?: ReactNode;
  children: ReactNode;
}

function Column({ side, title, list, back, close, rows, keys, facts, children, turn }: Omit<Props, "open">) {
  const heading = useRef<HTMLHeadingElement>(null);
  useFit(heading, title, true);
  const { bottom } = useOverflowFade(rows, [turn, title]);
  return (
    <div className={`${s.side} ${list ? s.list : ""}`} data-side={side}>
      <div className={s.top}>
        {back && (
          <button type="button" tabIndex={-1} onClick={back}>
            <span className={s.cap}>A</span>Vissza
          </button>
        )}
        {close && (
          <button type="button" tabIndex={-1} onClick={close}>
            Bezárom<span className={s.cap}>Esc</span>
          </button>
        )}
      </div>
      <h1 ref={heading} className={s.title}>{title}</h1>
      <div ref={rows} className={`${s.rows} ${bottom ? s.more : ""}`}>{children}</div>
      {facts}
      <div className={s.keys}>{keys}</div>
    </div>
  );
}

export function Side({ open, side, turn, ...rest }: Props) {
  const from = (side === "right" ? 1 : -1) * (calm() ? 0 : 24);
  return (
    <AnimatePresence>
      {open && (
        <motion.div key="side" className={`${s.stage} ${s[side]}`} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.18 } }} exit={{ opacity: 0, transition: { duration: 0.13 } }}>
          <motion.div key={turn} initial={{ opacity: 0, x: from }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}>
            <Column side={side} turn={turn} {...rest} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const Cap = ({ children }: { children: ReactNode }) => <span className={s.cap}>{children}</span>;

/** A bar under the words of a row: yellow when little is left. */
export function Bar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return <div className={`${s.meter} ${pct < 25 ? s.low : ""}`} role="img" aria-label={`${Math.round(pct)}%`}><i style={{ transform: `scaleX(${pct / 100})` }} /></div>;
}

/** A picture is larger than a line icon. */
export const signOf = (icon: unknown) => `${s.sign} ${typeof icon === "string" && isIconUrl(icon) ? s.picture : ""}`;
export const Arrow = ({ to = "right" }: { to?: "left" | "right" }) => <span className={s.arrow}><Icon name={to === "right" ? "chevron-right" : "chevron-left"} /></span>;
