// SolRP: ox_lib's progress circle as the "Folyamatkör" (design/mockups/interakciok.html):
// a thin white ring with the percent inside and the label beside it, on a small plate.
// `position` keeps ox_lib's meaning: "middle" (below the crosshair) or "bottom".
// As in stock ox_lib, the ring's animation end closes it and the fade-out end tells Lua
// "progressComplete". `cancel`: the key that stops it (SolRP addition of progress.lua), shown in the Játékmenü look (Line.tsx).
import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { CircleProgressbarProps } from "../../typings";
import { useProgressPercent } from "../../solrp/useProgressPercent";
import { useStyle } from "../../solrp/useStyle";
import { Line } from "./Line";
import s from "./progress.module.css";

const CircleProgressbar: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const [position, setPosition] = React.useState<"middle" | "bottom">("middle");
  const [label, setLabel] = React.useState("");
  const [runId, setRunId] = React.useState(0);
  const [cancel, setCancel] = React.useState<string | undefined>();
  const [lift, setLift] = React.useState(false);
  const lebego = useStyle() === "lebego";
  const percent = useProgressPercent(duration, visible && !lebego, runId);

  useNuiEvent("progressCancel", () => setVisible(false));

  useNuiEvent<CircleProgressbarProps>("circleProgress", (data) => {
    if (visible) return;
    setVisible(true);
    setLabel(data.label || "");
    setDuration(data.duration);
    setCancel(data.cancel);
    setLift(!!data.lift);
    setPosition(data.position || "middle");
    setRunId((id) => id + 1);
  });

  const over = () => fetchNui("progressComplete");
  if (lebego) return <Line {...{ visible, label, duration, runId, cancel, lift }} onEnd={() => setVisible(false)} onGone={over} />;

  return (
    <div className={`${s.circleWrap} ${position === "bottom" ? s.bottom : s.middle}`}>
      <ScaleFade visible={visible} onExitComplete={over}>
        <div className={`${s.group} game-plate`}>
          <div className={s.head} style={{ alignItems: "center", gap: "calc(16 * var(--mpx))" }}>
            {label && <span className={`${s.title} ${s.circleTitle}`}>{label}</span>}
            <div className={s.ring}>
              <svg viewBox="0 0 76 76">
                <circle className={s.ringTrack} cx="38" cy="38" r="30" />
                <circle
                  key={runId}
                  className={s.ringFill}
                  cx="38"
                  cy="38"
                  r="30"
                  strokeDasharray="188.5"
                  style={{ animationDuration: `${duration}ms` }}
                  onAnimationEnd={() => setVisible(false)}
                />
              </svg>
              <span className={`${s.pct} ${s.ringPct}`}>
                {percent}
                <small>%</small>
              </span>
            </div>
          </div>
        </div>
      </ScaleFade>
    </div>
  );
};

export default CircleProgressbar;
