import s from "./progress.module.css";

/** "X  Abbahagyom" under the progress: only when it can be stopped, with the key the player really has on it. */
export const CancelHint: React.FC<{ button?: string }> = ({ button }) =>
  button ? (
    <span className={s.cancel}>
      <span className="key">{button}</span>Abbahagyom
    </span>
  ) : null;
