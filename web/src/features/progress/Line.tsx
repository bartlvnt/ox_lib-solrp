import ScaleFade from "../../transitions/ScaleFade";
import { useProgressPercent } from "../../solrp/useProgressPercent";
import s from "./progress.module.css";

interface Props {
  visible: boolean;
  label?: string;
  duration: number;
  runId: number;
  /** The key that stops it, as the player has it; nothing when it cannot be stopped. */
  cancel?: string;
  /** The hotbar is in its place: over it. */
  lift?: boolean;
  onEnd: () => void;
  onGone: () => void;
}

/** The progress of the Játékmenü look, the same for ox_lib's bar and circle: the name, how many seconds are left, a line. */
export const Line: React.FC<Props> = ({ visible, label, duration, runId, cancel, lift, onEnd, onGone }) => {
  const percent = useProgressPercent(duration, visible, runId);
  return (
    <div className={`${s.low} ${lift ? s.over : ""}`}>
      <ScaleFade visible={visible} onExitComplete={onGone}>
        <div className="game-line">
          <div className={s.what}>
            <span>{label}</span>
            <b>{Math.ceil((duration * (1 - percent / 100)) / 1000)} mp</b>
          </div>
          <div className={s.bar}>
            <div key={runId} className={s.white} style={{ animationDuration: `${duration}ms` }} onAnimationEnd={onEnd} />
          </div>
          {cancel && (
            <div className={s.stop}>
              <span className="key">{cancel}</span>Abbahagyom
            </div>
          )}
        </div>
      </ScaleFade>
    </div>
  );
};
