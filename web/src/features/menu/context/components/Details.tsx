// SolRP: what stock ox_lib shows in a hover card (an option's "image" and "metadata"),
// drawn as a small glass card beside the menu, level with the hovered row.
import type { Option } from "../../../../typings";
import { Meter } from "../../Meter";
import s from "../../menu.module.css";

type MetaEntry = { label: string; value?: unknown; progress?: number };

const entries = (metadata: Option["metadata"]): MetaEntry[] => {
  if (!metadata) return [];
  if (Array.isArray(metadata))
    return metadata.map((m: string | MetaEntry) => (typeof m === "string" ? { label: m } : m));
  return Object.entries(metadata).map(([label, value]) => ({ label, value }));
};

interface Props {
  option: Option;
  top: number;
  side: "left" | "right";
}

const Details: React.FC<Props> = ({ option, top, side }) => {
  const list = entries(option.metadata);
  if (option.disabled || (!option.image && list.length === 0)) return null;

  return (
    <div className={`shade-spot-leb ${s.card} ${s.details} ${side === "left" ? s.detailsLeft : s.detailsRight}`} style={{ top }}>
      {option.image && <img src={option.image} alt="" />}
      {list.map((entry, index) => (
        <div className={s.detail} key={`context-metadata-${index}`}>
          {entry.value === undefined || entry.value === null ? (
            <div className={entry.progress === undefined ? undefined : s.detailLabel}>{entry.label}</div>
          ) : (
            <div className={s.detailRow}>
              <span className={s.detailLabel}>{entry.label}</span>
              <span className={`num ${s.detailValue}`}>{String(entry.value)}</span>
            </div>
          )}
          {entry.progress !== undefined && <Meter value={entry.progress} />}
        </div>
      ))}
    </div>
  );
};

export default Details;
