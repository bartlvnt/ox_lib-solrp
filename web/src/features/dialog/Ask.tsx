// SolRP: ox_lib's alert dialog in the Játékmenü look (rp-szerver design/DESIGN.md 11.12): no window, the question itself large in the middle, over it the
// picture of what it is about (`picture`: the name of an item), under it the two buttons.
// Enter confirms (on the other button it presses that one), Esc is the other one. `danger`, a decision that cannot be taken back: red, and for half a
// second after it appears nothing can press it, so that a key or a click meant for something else does not decide.
import { useIsPresent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { AlertProps } from "../../typings";
import { useLocales } from "../../providers/LocaleProvider";
import { Icon } from "../../solrp/Icon";
import { itemPictures } from "../../solrp/notices";
import s from "./ask.module.css";

const GUARD_MS = 500;
const sizeOf = (text: string) => (text.length > 44 ? s.small : text.length > 26 ? s.medium : "");

export const Ask: React.FC<{ data: AlertProps; onAnswer: (answer: "confirm" | "cancel") => void }> = ({ data, onAnswer }) => {
  const { locale } = useLocales();
  const [ready, setReady] = useState(!data.danger);
  const [tries, setTries] = useState(0);
  const open = useRef(ready); // for the key handler, which must not be a moment late
  const no = useRef<HTMLButtonElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  const answered = useRef(false);
  const here = useIsPresent(); // false while it fades away: closed by the game, it must not answer any more
  const picture = data.picture ? itemPictures(data.picture)[tries] : undefined;

  const answer = (what: "confirm" | "cancel") => {
    if (!here || answered.current || (what === "confirm" && !open.current)) return;
    answered.current = true;
    onAnswer(what);
  };

  useEffect(() => {
    if (open.current) return;
    const timer = window.setTimeout(() => {
      open.current = true;
      setReady(true);
    }, GUARD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!here) return;
    const onKey = (e: KeyboardEvent) => {
      const enter = e.code === "Enter" || e.code === "NumpadEnter";
      if (e.code === "Tab") {
        // The two buttons are all there is: the page behind must not get the focus.
        e.preventDefault();
        (document.activeElement === no.current || !no.current ? yes : no).current?.focus();
      }
      if (!enter && e.code !== "Escape") return;
      e.preventDefault(); // otherwise Enter would also click the button in focus
      if (e.repeat) return; // held down since before the question
      answer(enter && document.activeElement !== no.current ? "confirm" : "cancel");
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  return (
    <div className={s.stage} role="alertdialog" aria-modal="true" aria-labelledby="solrp-ask" aria-describedby="solrp-ask-text">
      <div className={s.ask}>
        {picture && <img className={s.picture} src={picture} alt="" onError={() => setTries((n) => n + 1)} />}
        <h1 id="solrp-ask" className={`${s.title} ${sizeOf(data.header ?? "")}`}>{data.header}</h1>
        <div id="solrp-ask-text" className={s.text}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.content ?? ""}</ReactMarkdown>
        </div>
        <div className={s.buttons}>
          <button ref={yes} type="button" className={`${s.button} ${data.danger ? s.danger : s.main} ${ready ? "" : s.wait}`} aria-disabled={!ready} onClick={() => answer("confirm")}>
            {data.danger && <Icon name="alert" />}
            {data.labels?.confirm || locale.ui.confirm}
            <span className={s.cap}>Enter</span>
          </button>
          {data.cancel && (
            <button ref={no} type="button" className={`${s.button} ${s.other}`} onClick={() => answer("cancel")}>
              {data.labels?.cancel || locale.ui.cancel}
              <span className={s.cap}>Esc</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
