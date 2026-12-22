// SolRP: ox_lib's progress bar as the HUD line (design/mockups/menuk.html): the label and the
// percent above a thin white line, on a small plate. As in stock ox_lib, the line's animation end
// closes it and the fade-out end tells Lua "progressComplete".
// The "X Megszakítás" hint of the mockup is not shown: Lua does not send canCancel to the UI.
import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { ProgressbarProps } from "../../typings";
import { useProgressPercent } from "../../solrp/useProgressPercent";
import s from "./progress.module.css";

const Progressbar: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [label, setLabel] = React.useState("");
  const [duration, setDuration] = React.useState(0);
  const [runId, setRunId] = React.useState(0);
  const percent = useProgressPercent(duration, visible, runId);

  useNuiEvent("progressCancel", () => setVisible(false));

  useNuiEvent<ProgressbarProps>("progress", (data) => {
    setVisible(true);
    setLabel(data.label);
    setDuration(data.duration);
    setRunId((id) => id + 1);
  });

  return (
    <div className={s.barWrap}>
      <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
        <div className={`${s.group} game-plate`}>
          <div className={s.head}>
            <span className={s.title}>{label}</span>
            <span className={s.pct}>
              {percent}
              <small>%</small>
            </span>
          </div>
          <div className={s.line}>
            <div
              key={runId}
              className={s.fill}
              style={{ animationDuration: `${duration}ms` }}
              onAnimationEnd={() => setVisible(false)}
            />
          </div>
        </div>
      </ScaleFade>
    </div>
  );
};

export default Progressbar;
