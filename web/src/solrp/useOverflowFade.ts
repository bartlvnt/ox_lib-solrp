import { RefObject, useEffect, useState } from "react";

// Which edges of a scroll box hide more content, so the box can fade those edges instead of
// cutting a row in half.
export function useOverflowFade(ref: RefObject<HTMLElement>, deps: unknown[]) {
  const [edges, setEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdges({ top: el.scrollTop > 2, bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 2 });
    update();
    el.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return edges;
}

export const fadeClass = (edges: { top: boolean; bottom: boolean }, s: Record<string, string>) =>
  edges.top && edges.bottom ? s.fadeBoth : edges.top ? s.fadeTop : edges.bottom ? s.fadeBottom : "";
