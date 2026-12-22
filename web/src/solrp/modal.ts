// SolRP: Mantine Modal as a dark glass card over a dimmed game (no blur: DESIGN.md forbids
// backdrop-filter over the game). Width follows ox_lib's size names, in mockup px.
import type { ModalProps } from "@mantine/core";

const WIDTH: Record<string, number> = { xs: 360, sm: 380, md: 440, lg: 560, xl: 720 };

export const modalWidth = (size?: string) => `min(92vw, calc(${WIDTH[size ?? "sm"] ?? WIDTH.sm} * var(--mpx) * var(--solrp-modal-grow)))`;

export const modalStyles: ModalProps["styles"] = {
  // The values are variables (solrp/base.css) so the "Lebegő" style can take the card away.
  overlay: { background: "var(--solrp-modal-veil) !important", opacity: "1 !important" },
  modal: {
    padding: "var(--solrp-modal-pad) !important",
    background: "var(--solrp-modal-bg)",
    borderRadius: "var(--solrp-modal-radius)",
    boxShadow: "var(--solrp-modal-shadow)",
    textShadow: "var(--solrp-modal-text-shadow)",
    color: "var(--color-text)",
    fontFamily: "var(--font-ui)",
  },
  header: { display: "none" },
  body: { padding: 0 },
};
