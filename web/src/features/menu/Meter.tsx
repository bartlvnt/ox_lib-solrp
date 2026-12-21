import s from "./menu.module.css";

// The HUD's line meter (DESIGN.md: "Vonal-mérő"): white fill, red below 25 %.
// ox_lib's colorScheme is ignored: color only carries meaning.
export function Meter({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={`${s.meter} ${pct < 25 ? s.low : ""}`}>
      <i style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
}
