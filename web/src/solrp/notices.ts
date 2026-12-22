// The drawing and the color of a notice (rp-szerver design/DESIGN.md 11.12). The pictures are copied by design/sync-design.mjs.
import type { IconName } from "./Icon";

const files = import.meta.glob<string>("./design/items/*.webp", { eager: true, import: "default" });
const picture = (name: string) => files[`./design/items/${name}.webp`];

export type Kind = "health" | "food" | "tool" | "paper" | "money" | "plain";

// Names scripts use for an icon (ours and Font Awesome's) -> item picture, its kind.
const PICTURES: Record<string, [string, Kind]> = {
  bank: ["money", "money"], coins: ["money", "money"], "money-bill": ["money", "money"], "sack-dollar": ["money", "money"], "dollar-sign": ["money", "money"],
  medkit: ["firstaid", "health"], "truck-medical": ["firstaid", "health"], heart: ["firstaid", "health"], "kit-medical": ["firstaid", "health"],
  key: ["car_key", "paper"], fuel: ["jerry_can", "food"], "gas-pump": ["jerry_can", "food"],
  box: ["crate_wood", "food"], "box-open": ["crate_wood", "food"], wrench: ["repairkit", "tool"], "screwdriver-wrench": ["repairkit", "tool"],
  burger: ["burger", "food"], food: ["burger", "food"], radio: ["radio", "tool"], phone: ["phone", "tool"],
  invoice: ["invoice", "paper"], "file-invoice": ["invoice", "paper"], shield: ["police_badge", "tool"], "shield-halved": ["police_badge", "tool"], "id-card": ["id_card", "paper"],
};

export type Tone = "success" | "error" | "warning" | "info";
/** What it means decides the color first; without a meaning, what it is about. */
const TONE_KIND: Partial<Record<Tone, Kind>> = { success: "money", error: "health", warning: "food" };
export const TONE_SIGN: Record<Tone, IconName> = { info: "bell", success: "check", error: "alert", warning: "alert" };

export function noticeLook(icon: unknown, tone: Tone, value?: string): { src?: string; kind: Kind } {
  const known = typeof icon === "string" ? PICTURES[icon] : undefined;
  const [name, kind] = known ?? (value?.includes("$") ? PICTURES.bank : []);
  return { src: name && picture(name), kind: TONE_KIND[tone] ?? kind ?? "plain" };
}
