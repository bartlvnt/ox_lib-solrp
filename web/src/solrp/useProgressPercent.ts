import { useEffect, useState } from "react";

// Whole-number percent of a timed progress, for display only: the end of the run is still
// signalled by the CSS animation, as in stock ox_lib. Re-renders only when the number changes.
export function useProgressPercent(duration: number, running: boolean, runId: number) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!running || duration <= 0) return;
    setPercent(0);
    const start = performance.now();
    let last = 0;
    let raf = requestAnimationFrame(function tick(now) {
      const next = Math.min(100, Math.floor(((now - start) / duration) * 100));
      if (next !== last) {
        last = next;
        setPercent(next);
      }
      if (next < 100) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [duration, running, runId]);

  return percent;
}
