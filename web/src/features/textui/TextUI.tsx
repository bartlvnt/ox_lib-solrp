// SolRP: ox_lib's text UI as the "gombfelirat" (design/mockups/interakciok.html).
// The common "[E] - Garázs megnyitása" text becomes a key cap and a label. Each further line
// ("\n") is a quieter secondary action, e.g. "[G] Autó tárolása". Text without a [key] shows
// the icon (if any) and the label. `iconColor`, `style` and `alignIcon` are ignored; the default
// position is left-center, as on the mockup (stock ox_lib: right-center).
import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import ScaleFade from "../../transitions/ScaleFade";
import type { TextUiPosition, TextUiProps } from "../../typings";
import { ItemIcon } from "../../solrp/ItemIcon";
import s from "./textui.module.css";

const POSITION: Record<TextUiPosition, string> = {
  "left-center": s.left,
  "right-center": s.right,
  "top-center": s.top,
  "bottom-center": s.bottom,
};

interface Line {
  key?: string;
  label: string;
}

// "[E] - Open", "[E] Open", "[F1]: Open" -> key and label. Markdown emphasis is dropped.
function parseLines(text: string): Line[] {
  return text
    .split(/\n|<br\s*\/?>/i)
    .map((line) => line.replace(/\*\*|__/g, "").trim())
    .filter(Boolean)
    .map((line) => {
      const match = /^\[([^\]]{1,16})\]\s*[-–:]?\s*(.*)$/.exec(line);
      return match ? { key: match[1].trim(), label: match[2] } : { label: line };
    });
}

const TextUI: React.FC = () => {
  const [data, setData] = React.useState<TextUiProps>({ text: "" });
  const [visible, setVisible] = React.useState(false);

  useNuiEvent<TextUiProps>("textUi", (data) => {
    setData(data);
    setVisible(true);
  });

  useNuiEvent("textUiHide", () => setVisible(false));

  const lines = parseLines(data.text);

  return (
    <div className={`${s.wrap} ${POSITION[data.position ?? "left-center"] ?? s.left}`}>
      <ScaleFade visible={visible}>
        <div className={`${s.wrap} shade-spot hud`} style={{ position: "relative", alignItems: "inherit" }}>
          {lines.map((line, i) => (
            <div key={i} className={`${s.row} ${i > 0 ? s.secondary : ""}`}>
              {line.key ? (
                <span className="key">{line.key}</span>
              ) : (
                i === 0 && data.icon && <ItemIcon icon={data.icon} animation={data.iconAnimation} className={s.icon} />
              )}
              <span className={s.label}>{line.label}</span>
            </div>
          ))}
        </div>
      </ScaleFade>
    </div>
  );
};

export default TextUI;
