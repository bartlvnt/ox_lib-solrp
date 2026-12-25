// What stands over a field on the paper of the Játékmenü look (Form.tsx): the end of a label in brackets, "Összeg ($1–500)", goes to the end of the line.
import type { ReactNode } from "react";
import { FieldError } from "react-hook-form";
import { Icon } from "../../../solrp/Icon";
import { useStyle } from "../../../solrp/useStyle";
import s from "../form.module.css";

export function parted(text?: string): [string, string | undefined] {
  const label = String(text ?? ""); // a script may leave it out
  const found = /^(.*\S)\s*\(([^()]{1,26})\)(\?|:)?$/.exec(label);
  return found ? [found[1] + (found[3] === "?" ? "?" : ""), found[2]] : [label.replace(/:$/, ""), undefined];
}

/** The label of a field in the look that is on, and in the Játékmenü one what is wrong with it. `count`: how much is written, and how much may be. */
export function useField(row: { label?: string }, error?: FieldError, count?: [number, number]): { lebego: boolean; label: ReactNode; error?: string } {
  const lebego = useStyle() === "lebego";
  if (!lebego) return { lebego, label: row.label };
  const [name, end] = parted(row.label);
  const written = count && `${count[0]} / ${count[1]}`;
  return { lebego, label: <span className={s.name}><span>{name}</span>{(written || end) && <span>{[end, written].filter(Boolean).join(" · ")}</span>}</span>, error: error && wrong(error) };
}

export function wrong(error: FieldError): string {
  if (error.type === "min" || error.type === "max" || error.type === "minLength" || error.type === "maxLength") return error.message || "Ez így nem jó.";
  return "Ezt töltsd ki.";
}
export const Bad = ({ text }: { text?: string }) => (text ? <div className={s.bad} role="alert"><Icon name="alert" />{text}</div> : null);
