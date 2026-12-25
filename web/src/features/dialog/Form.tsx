// ox_lib's input dialog in the Játékmenü look (rp-szerver docs/uj-feluletek-8.md 64., design/targyak/kepernyok/64.jpg): the question large at the left with
// what it is for, the main button under it, at the right a sheet of paper with the fields. All of ox_lib's fields are there; what does not fit scrolls on
// the paper, and the button is always in sight. The script may give three things more in the options: `text` (what it is for), `form` (the head of the
// paper) and `confirm` (what the button says).
// Enter sends it. The press that opened it does not: neither a held Enter, nor the held letter that would be typed into the first field.
import { ReactNode, useEffect, useLayoutEffect, useRef } from "react";
import type { InputProps } from "../../typings";
import { useIsPresent } from "framer-motion";
import { useLocales } from "../../providers/LocaleProvider";
import { useOverflowFade } from "../../solrp/useOverflowFade";
import sheet from "../../solrp/pictures/cedula.webp";
import s from "./form.module.css";

const GUARD_MS = 250;
const SIZES = [190, 150, 124, 104, 84, 64, 50];

type Row = InputProps["rows"][number];
/** Short things stand two in a line, when the next one is short too. */
const short = (row?: Row) =>
  !!row && (row.label ?? "").length < 22 && !("description" in row && row.description) &&
  (row.type === "number" || row.type === "time" || row.type === "color" || row.type === "date" || (row.type === "input" && !!row.password) || (row.type === "select" && row.options.every((one) => String(one.label ?? one.value).length < 16)));
export function halves(rows: Row[]): boolean[] {
  const out = rows.map(() => false);
  for (let i = 0; i < rows.length; i++) if (short(rows[i]) && short(rows[i + 1])) { out[i] = out[i + 1] = true; i++; }
  return out;
}

export const Form: React.FC<{ data: InputProps; onSend: () => void; onCancel: () => void; children: ReactNode }> = ({ data, onSend, onCancel, children }) => {
  const { locale } = useLocales();
  const here = useIsPresent(); // false while it fades away: it was sent, or the game closed it
  const title = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const since = useRef(performance.now() + GUARD_MS);
  const fresh = useRef(false); // a key was pressed since it is open, not only held
  const { bottom } = useOverflowFade(body, [data]);
  const cancel = data.options?.allowCancel !== false;

  useLayoutEffect(() => {
    const fit = () => {
      const el = title.current;
      if (!el) return;
      for (const size of SIZES) {
        el.style.setProperty("--fit", String(size));
        const lines = Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
        if (el.scrollWidth <= el.clientWidth + 1 && lines <= (size > 104 ? 2 : 3)) return;
      }
    };
    fit();
    void document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [data.heading]);

  // Writing can begin at once, when there is something to write into first.
  useEffect(() => {
    const first = body.current?.querySelector<HTMLElement>("input, textarea");
    const row = data.rows[0];
    if (first && row && !first.hasAttribute("disabled") && (row.type === "input" || row.type === "number" || row.type === "textarea")) first.focus({ preventScroll: true });
  }, [data]);

  const send = () => { if (here && performance.now() >= since.current) { since.current = performance.now() + GUARD_MS; onSend(); } };
  useEffect(() => {
    if (!here) return;
    const onKey = (e: KeyboardEvent) => {
      if (!e.repeat) fresh.current = true;
      else if (!fresh.current) { e.preventDefault(); e.stopPropagation(); return; }
      const target = e.target as HTMLElement;
      if (e.code === "Enter" || e.code === "NumpadEnter") {
        if (target.closest?.('textarea, button, [aria-expanded="true"], [role="dialog"]:not(form)')) return; // a new line, that button, the list or the calendar that is open
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) send();
      } else if (e.code === "Escape" && !e.repeat) {
        if (document.querySelector('.mantine-Popover-dropdown, .mantine-Select-dropdown, .mantine-MultiSelect-dropdown, .mantine-ColorInput-dropdown, .mantine-DatePicker-dropdown, .mantine-DateRangePicker-dropdown')) return; // that closes first
        if (cancel) { e.preventDefault(); onCancel(); }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  return (
    <form className={s.stage} noValidate onSubmit={(e) => { e.preventDefault(); send(); }} role="dialog" aria-modal="true" aria-label={data.heading}>
      <div className={s.ask}>
        <h1 ref={title}>{data.heading}</h1>
        {data.options?.text && <p>{data.options.text}</p>}
      </div>
      <div className={s.do}>
        <button type="submit">{data.options?.confirm || locale.ui.confirm}<span className={s.cap}>Enter</span></button>
      </div>
      {cancel && <button type="button" className={s.exit} onClick={() => here && onCancel()}>{locale.ui.cancel}<span className={s.cap}>Esc</span></button>}
      <div className={s.paper}>
        <img src={sheet} alt="" />
        <b className={s.head}>{data.options?.form || "Adatlap"}</b>
        <div ref={body} className={`${s.body} ${bottom ? s.more : ""}`}>{children}</div>
      </div>
    </form>
  );
};

/** One field on the paper. */
export const Half = ({ half, children }: { half: boolean; children: ReactNode }) => <div className={half ? s.half : s.full}>{children}</div>;
