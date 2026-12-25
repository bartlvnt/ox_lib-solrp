// The drawing of a notice (rp-szerver design/DESIGN.md 11.12). The pictures are copied by design/sync-design.mjs.
import type { IconName } from "./Icon";

const files = import.meta.glob<string>("./design/items/*.webp", { eager: true, import: "default" });
const picture = (name: string) => files[`./design/items/${name}.webp`];
/** Where the picture of an item may be, best first: built into the page, or ox_inventory's own (its fxmanifest serves them). */
export const itemPictures = (name: string) =>
  /^[\w-]+$/.test(name) ? [picture(name), `nui://ox_inventory/web/images/small/${name}.webp`, `nui://ox_inventory/web/images/${name}.png`].filter((src): src is string => !!src) : [];

// Names scripts use for an icon (ours and Font Awesome's) -> item picture.
const PICTURES: Record<string, string> = {
  bank: "money", coins: "money", "money-bill": "money", "sack-dollar": "money", "dollar-sign": "money",
  medkit: "firstaid", "truck-medical": "firstaid", heart: "firstaid", "kit-medical": "firstaid",
  key: "car_key", fuel: "jerry_can", "gas-pump": "jerry_can",
  box: "crate_wood", "box-open": "crate_wood", wrench: "repairkit", "screwdriver-wrench": "repairkit",
  burger: "burger", food: "burger", radio: "radio", phone: "phone",
  invoice: "invoice", "file-invoice": "invoice", shield: "police_badge", "shield-halved": "police_badge", "id-card": "id_card",
};

export type Tone = "success" | "error" | "warning" | "info";
export const TONE_SIGN: Record<Tone, IconName> = { info: "bell", success: "check", error: "alert", warning: "alert" };

/** The picture of what it is about. A warning and an error always have the triangle instead: that is what they are about. */
export function noticePicture(icon: unknown, tone: Tone, value?: string): string | undefined {
  if (tone === "error" || tone === "warning") return undefined;
  const name = (typeof icon === "string" && PICTURES[icon]) || (value?.includes("$") ? "money" : undefined);
  return name && picture(name);
}
