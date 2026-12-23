import { useEffect } from "react";

/** Tells the notices (notifications/Stack.module.css) that a menu stands at the right side of the screen. */
export function useCorner(taken: boolean) {
  useEffect(() => {
    if (!taken) return;
    document.documentElement.toggleAttribute("data-menu-right", true);
    return () => void document.documentElement.toggleAttribute("data-menu-right", false);
  }, [taken]);
}
