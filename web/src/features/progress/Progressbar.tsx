// SolRP: ox_lib's progress bar as the HUD line (design/mockups/menuk.html): the label and the
// percent above a thin white line, on a small plate. As in stock ox_lib, the line's animation end
// closes it and the fade-out end tells Lua "progressComplete".
// `cancel`: the key that stops it (SolRP addition of progress.lua), shown in the Játékmenü look.
import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { ProgressbarProps } from "../../typings";
import { useProgressPercent } from "../../solrp/useProgressPercent";
import { useStyle } from "../../solrp/useStyle";
import { CancelHint } from "./CancelHint";
import s from "./progress.module.css";

const Progressbar: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [label, setLabel] = React.useState("");
  const [duration, setDuration] = React.useState(0);
  const [runId, setRunId] = React.useState(0);
  const [cancel, setCancel] = React.useState<string | undefined>();
  const percent = useProgressPercent(duration, visible, runId);
  // The Játékmenü says how much is left, not how much is done.
  const seconds = useStyle() === "lebego" ? Math.ceil((duration * (1 - percent / 100)) / 1000) : null;

  useNuiEvent("progressCancel", () => setVisible(false));

  useNuiEvent<ProgressbarProps>("progress", (data) => {
    setVisible(true);
    setLabel(data.label);
    setDuration(data.duration);
    setCancel(data.cancel);
    setRunId((id) => id + 1);
  });

  return (
    <div className={s.barWrap}>
      <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
        <div className={`${s.group} game-plate`}>
          <div className={s.head}>
            <span className={s.title}>{label}</span>
            <span className={s.pct}>
              {seconds ?? percent}
              <small>{seconds === null ? "%" : " mp"}</small>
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
        <CancelHint button={cancel} />
      </ScaleFade>
    </div>
  );
};

export default Progressbar;
