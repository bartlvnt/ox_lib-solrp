import { useSyncExternalStore } from "react";
import { ui } from "./design/theme/theme";

/** The player's interface style: "solrp", or "lebego" (the Játékmenü, rp-szerver design/DESIGN.md 11.12). */
export const useStyle = () => useSyncExternalStore(ui.subscribe, ui.get).style;
/** "Kevesebb mozgás": only a short fade is left of a movement. */
export const calm = () => ui.get().reduceMotion;
