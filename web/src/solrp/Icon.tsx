// SolRP line icons on a 24x24 grid, drawn in the text color (DESIGN.md: stroke icons, no emoji).
// The same paths as szn_hud and design/mockups, plus the ones ox_lib's elements need.
const PATHS = {
  bank: "M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  shield: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z",
  food: "M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 6 0 8v10",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  alert: "M12 4l9 16H3zM12 10v4M12 17h.01",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l2.7 2.7L16 9.8",
  cross: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6",
  "chevron-left": "M15 6l-6 6 6 6",
  "chevron-right": "M9 6l6 6-6 6",
  "chevron-down": "M6 9l6 6 6-6",
  close: "M6 6l12 12M18 6L6 18",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  wrench: "M15 4a5 5 0 0 0-4.6 7L4 17.4 6.6 20l6.4-6.4A5 5 0 0 0 20 9l-3 3-3-1-1-3 3-3z",
  car: "M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v5h-3v-2H6v2H3zM3 13h18M7 16h.01M17 16h.01",
  invoice: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  box: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  key: "M15.5 4a4.5 4.5 0 1 0 .01 0M12.3 11.7L4 20M6.5 17.500l2.3 2.300M9.5 14.500l2 2",
  auto: "M4 14l2-6a2 2 0 0 1 2-1.4h8A2 2 0 0 1 18 8l2 6v5h-3v-2H7v2H4zM4 14h16M7.5 14.3v.1M16.5 14.3v.1",
  bill: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4",
  spanner: "M14 6a4 4 0 0 1 5-1l-3 3 1 2 2 1 3-3a4 4 0 0 1-5.5 5L9 21l-4-4 8.5-8A4 4 0 0 1 14 6z",
  handset: "M8 8h8v13H8zM10 8V3M10.5 12h3M10.5 17v.1M13.5 17v.1",
  id: "M3 6h18v12H3zM8 10a1.7 1.7 0 1 0 .1 0M5.5 15.500a2.6 2.6 0 0 1 5 0M14 10h4M14 14h4",
  run: "M13 4.500a1.5 1.5 0 1 0 .1 0M6 13l3-4 4-1 3 4h3M12 12l-2 4-5 1M11 15l4 2v4",
  person: "M12 4a4 4 0 1 0 .1 0M4 21a8 8 0 0 1 16 0",
  people: "M9 5a3.5 3.5 0 1 0 .1 0M3 20a6 6 0 0 1 12 0M16 5.500a3 3 0 0 1 0 6M17 14.500a5.5 5.5 0 0 1 4 5.5",
  gear: "M12 9a3 3 0 1 0 .1 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2 2M16.4 16.400l2 2M18.4 5.600l-2 2M7.6 16.400l-2 2",
  search: "M11 4a7 7 0 1 1-.1 0M16 16l5 5",
  message: "M4 5h16v11H11l-5 4v-4H4z",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
} as const;

export type IconName = keyof typeof PATHS;

export const isIconName = (name: unknown): name is IconName => typeof name === "string" && name in PATHS;

interface Props {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
