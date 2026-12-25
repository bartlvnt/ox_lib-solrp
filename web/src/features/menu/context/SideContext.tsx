// The context menu in the Játékmenü look (Side.tsx, rp-szerver docs/uj-feluletek-8.md 62.). The clicks go to ox_lib as ever. New: the keys. W and S (or the
// arrows) step, Enter picks, A, the left arrow or Backspace goes back to the menu it came from, Esc closes.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ContextMenuProps, Option } from "../../../typings";
import { fetchNui } from "../../../utils/fetchNui";
import { ItemIcon } from "../../../solrp/ItemIcon";
import { play } from "../../../solrp/sounds";
import { useCorner } from "../useCorner";
import { Arrow, Bar, Cap, Side, signOf } from "../Side";
import { factsOf } from "./components/Details";
import s from "../side.module.css";

/** The press that opened the menu, or picked in the one before it, picks nothing here. */
const GUARD_MS = 220;

/** "12. 24. 18:42" and "3. fokozat" are words, not the first point of a list. */
const words = (text: string) => text.replace(/^(\s*\d+)([.)])/gm, "$1\\$2");
const pressable = (option: Option) => !option.disabled && !option.readOnly;

export const SideContext: React.FC<{ menu: ContextMenuProps; open: boolean; turn: number; onClose: () => void }> = ({ menu, open, turn, onClose }) => {
  const options = Object.entries(menu.options);
  const first = Math.max(0, options.findIndex(([, option]) => pressable(option)));
  const [at, setAt] = useState(first);
  const rows = useRef<HTMLDivElement>(null);
  const facts = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState<string>(); // the picture that did not come
  const since = useRef(0); // nothing is picked before this moment
  const side = (menu.position ?? "top-right").endsWith("right") ? "right" : "left";
  useCorner(open && side === "right");

  // Another menu: it starts at its first row that can be pressed.
  useLayoutEffect(() => {
    setAt(first);
    since.current = performance.now() + GUARD_MS;
  }, [turn]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (index: number) => {
    const [key, option] = options[index] ?? [];
    if (!open || !option || performance.now() < since.current) return;
    if (!pressable(option)) return;
    since.current = performance.now() + 2 * GUARD_MS; // one press, one answer: a double click does not press what comes next
    play("ui_click");
    if (option.menu) fetchNui("openContext", { id: option.menu, back: false });
    else fetchNui("clickContext", key);
  };
  const back = menu.menu ? () => { if (open && performance.now() >= since.current) { since.current = performance.now() + GUARD_MS; play("ui_close"); fetchNui("openContext", { id: menu.menu, back: true }); } } : undefined;

  useEffect(() => {
    if (!open) return;
    const step = (by: number) => {
      const next = at + by;
      if (next < 0 || next >= options.length) return;
      play("ui_select");
      setAt(next);
      rows.current?.children[next]?.scrollIntoView({ block: "nearest" });
      if (next === 0) rows.current?.scrollTo({ top: 0 });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Escape") { if (!e.repeat) onClose(); return; }
      if (e.code === "ArrowDown" || e.code === "KeyS") { e.preventDefault(); step(1); }
      else if (e.code === "ArrowUp" || e.code === "KeyW") { e.preventDefault(); step(-1); }
      else if (e.repeat) return;
      else if (e.code === "Enter" || e.code === "NumpadEnter") { e.preventDefault(); pick(at); }
      else if (e.code === "Backspace" || e.code === "ArrowLeft" || e.code === "KeyA") back?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Level with its row, and never out of the picture.
  const chosen = options[at]?.[1];
  const list = chosen && !chosen.disabled ? factsOf(chosen.metadata) : [];
  const known = !!chosen && !chosen.disabled && ((!!chosen.image && chosen.image !== broken) || list.length > 0);
  const place = () => {
    const card = facts.current, row = rows.current?.children[at], frame = card?.parentElement;
    if (!card || !row || !frame) return;
    const top = row.getBoundingClientRect().top - frame.getBoundingClientRect().top;
    card.style.top = `${Math.max(16, Math.min(top, frame.clientHeight - card.offsetHeight - 16))}px`;
  };
  useLayoutEffect(place);

  return (
    <Side
      open={open}
      side={side}
      turn={turn}
      title={menu.title}
      back={back}
      close={menu.canClose === false ? undefined : onClose}
      rows={rows}
      keys={
        <>
          <span><Cap>W</Cap><Cap>S</Cap><span>Lépek</span></span>
          {options.some(([, option]) => pressable(option)) && <button type="button" tabIndex={-1} onClick={() => pick(at)}><Cap>Enter</Cap>Kiválasztom</button>}
        </>
      }
      facts={
        known && (
          <div ref={facts} className={s.facts}>
            {chosen.image && chosen.image !== broken && <img src={chosen.image} alt="" onLoad={place} onError={() => setBroken(chosen.image)} />}
            {list.length > 0 && <div>{list.map((fact, i) => (
              <div key={i} className={s.fact}>
                <div><span>{fact.label}</span>{fact.value !== undefined && fact.value !== null && <b>{String(fact.value)}</b>}</div>
                {fact.progress !== undefined && <Bar value={fact.progress} />}
              </div>
            ))}</div>}
          </div>
        )
      }
    >
      {options.map(([key, option], i) => {
        const can = pressable(option);
        return (
          <div
            key={`${turn}-${key}`}
            role="button"
            aria-disabled={option.disabled}
            className={`${s.row} ${i === at ? (can ? s.on : s.at) : ""} ${option.readOnly ? s.read : ""} ${option.disabled ? s.off : ""}`}
            onMouseMove={(e) => { if (i !== at && (e.movementX || e.movementY)) setAt(i); /* a list that scrolls under a still mouse is not a movement */ }}
            onClick={(e) => { if (e.detail < 2) pick(i); }}
          >
            {option.icon && <span className={signOf(option.icon)}><ItemIcon icon={option.icon} animation={option.iconAnimation} /></span>}
            <div className={s.body}>
              {(option.title || Number.isNaN(+key)) && <div className={s.name}><ReactMarkdown>{words(String(option.title || key))}</ReactMarkdown></div>}
              {option.description && <div className={s.sub}><ReactMarkdown>{words(String(option.description))}</ReactMarkdown></div>}
              {option.progress !== undefined && <Bar value={option.progress} />}
            </div>
            {can && (option.menu || option.arrow) && option.arrow !== false && <Arrow />}
          </div>
        );
      })}
    </Side>
  );
};
