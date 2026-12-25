// SolRP: Mantine component styles for every form field ox_lib's input dialog can show
// (design/mockups/menuk.html "Párbeszédablak", design/menu.px.css .field). Applied once in the
// theme, so text, number, select, multi-select, textarea, checkbox, slider, color, date and time
// fields all share the look: a faint tile, white outline on focus, small uppercase labels.
import type { MantineThemeOverride } from "@mantine/core";

const mpx = (n: number) => `calc(${n} * var(--mpx))`;

const field = {
  minHeight: "var(--solrp-field-height)",
  height: "auto",
  paddingTop: 0,
  paddingBottom: 0,
  border: 0,
  // Variables (solrp/base.css): the "Lebegő" style draws a thin underline instead of a tile.
  borderRadius: "var(--solrp-field-radius)",
  background: "var(--solrp-field-bg)",
  boxShadow: "var(--solrp-field-line)",
  color: "var(--color-text)",
  fontFamily: "var(--font-ui)",
  fontSize: "var(--solrp-field-size)",
  fontWeight: 600,
  transition: "box-shadow var(--dur-fast) var(--ease)",
  "&::placeholder": { color: "var(--color-text-muted)", fontWeight: 500 },
  "&:focus, &:focus-within": { boxShadow: "var(--solrp-field-focus)", outline: "none" },
  // Mantine says it with aria-invalid; after the focus, so that a wrong field stays red while one writes in it.
  '&[data-invalid], &[aria-invalid="true"]': { boxShadow: "var(--solrp-field-invalid)", color: "var(--color-text)" },
  "&[aria-invalid=\"true\"]::placeholder": { color: "var(--color-text-muted)" },
  "&:disabled, &[data-disabled]": { opacity: 0.5, background: "var(--solrp-field-bg)", color: "var(--color-text)" },
};

const label = {
  marginBottom: mpx(6),
  // Size and family in one: a small uppercase label, or a plain line in the Játékmenü.
  font: "var(--solrp-label-font)",
  letterSpacing: "var(--solrp-label-tracking)",
  textTransform: "var(--solrp-label-case)" as "none",
  color: "var(--solrp-field-label)",
};

// An error is never only red: a warning sign before the words (rp-szerver design/DESIGN.md 10.).
const SIGN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 4l9 16H3zM12 10v4M12 17h.01'/%3E%3C/svg%3E") center / contain no-repeat`;
const alertSign = {
  content: '""',
  display: "inline-block",
  width: "1em",
  height: "1em",
  marginRight: "0.35em",
  verticalAlign: "-0.12em",
  background: "var(--color-danger)",
  mask: SIGN,
  WebkitMask: SIGN,
};

// Drop-downs (select options, date picker, color picker) are small glass cards.
const dropdown = {
  padding: mpx(6),
  border: 0,
  borderRadius: "var(--radius-m)",
  // Opaque: a drop-down covers other fields, which must not shine through.
  background: "var(--solrp-drop-bg)",
  boxShadow: "var(--shadow-card), inset 0 0 0 1px var(--color-card-line)",
  color: "var(--color-text)",
};

const option = {
  borderRadius: "var(--radius-s)",
  color: "var(--color-text-soft)",
  fontSize: "var(--text-md)",
  fontWeight: 600,
  "&[data-hovered], &:hover": { background: "var(--color-tile)", color: "var(--color-text)" },
  "&[data-selected], &[data-selected]:hover": { background: "var(--color-text)", color: "var(--color-ink)" },
};

const calendar = {
  // In the Játékmenü look the days are as large as the rest (base.css).
  calendarBase: { maxWidth: "var(--solrp-calendar)" },
  calendarHeader: { maxWidth: "var(--solrp-calendar)" },
  calendarHeaderLevel: { color: "var(--color-text)", fontWeight: 700, fontSize: "var(--solrp-day-size)" },
  calendarHeaderControl: { color: "var(--color-text-muted)", "&:hover": { background: "var(--color-tile)" } },
  weekday: { color: "var(--color-text-muted)", fontSize: "var(--solrp-day-size)" },
  day: {
    borderRadius: "var(--radius-s)",
    width: "var(--solrp-day)",
    height: "var(--solrp-day)",
    lineHeight: "var(--solrp-day)",
    fontSize: "var(--solrp-day-size)",
    color: "var(--color-text)",
    "&:hover": { background: "var(--color-tile)" },
    "&[data-weekend]": { color: "var(--color-text-soft)" },
    "&[data-outside]": { color: "var(--color-text-muted)", opacity: 0.5 },
    "&[data-in-range]": { background: "var(--color-selected)", borderRadius: 0 },
    "&[data-selected], &[data-selected]:hover, &[data-first-in-range], &[data-last-in-range]": {
      background: "var(--color-text)",
      color: "var(--color-ink)",
      borderRadius: "var(--radius-s)",
    },
  },
};

export const fieldComponents: MantineThemeOverride["components"] = {
  Input: {
    styles: () => ({
      input: field,
      icon: { color: "var(--color-text-muted)" },
      rightSection: { color: "var(--color-text-muted)" },
    }),
  },
  InputWrapper: {
    styles: () => ({
      label,
      required: { color: "var(--solrp-field-label)" },
      description: { marginTop: mpx(-2), marginBottom: mpx(6), fontSize: "var(--solrp-field-small)", fontWeight: "var(--solrp-field-small-weight)" as "inherit", color: "var(--solrp-field-label)" },
      error: { marginTop: mpx(4), fontSize: "var(--solrp-field-small)", fontWeight: "var(--solrp-field-small-weight)" as "inherit", color: "var(--color-text)", "&::before": alertSign },
    }),
  },
  PasswordInput: {
    styles: () => ({ input: field, innerInput: { color: "var(--color-text)", fontWeight: 600, height: "100%" } }),
  },
  Select: { styles: () => ({ dropdown, item: option }) },
  MultiSelect: {
    styles: () => ({
      dropdown,
      item: option,
      // Picked values are chips (shared.css .chip).
      value: {
        height: mpx(22),
        margin: mpx(3),
        borderRadius: "var(--radius-pill)",
        background: "var(--solrp-chip-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: "var(--text-label)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
      },
      searchInput: { color: "var(--color-text)" },
    }),
  },
  NumberInput: {
    styles: () => ({
      control: {
        border: 0,
        color: "var(--color-text-muted)",
        background: "transparent",
        "&:hover": { color: "var(--color-text)", background: "var(--color-tile)" },
      },
    }),
  },
  Textarea: { styles: () => ({ input: { paddingTop: "var(--solrp-field-pad)", paddingBottom: "var(--solrp-field-pad)" } }) },
  // The list menu's checkbox: a key-cap sized square, white with a dark tick when on.
  Checkbox: {
    styles: () => ({
      input: {
        width: mpx(18),
        height: mpx(18),
        border: 0,
        borderRadius: "var(--radius-key)",
        background: "transparent",
        boxShadow: "inset 0 0 0 1.5px var(--color-glass-line)",
        cursor: "pointer",
        "&:checked": { background: "var(--color-text)", boxShadow: "none" },
        "&:checked + svg": { color: "var(--color-ink) !important" },
      },
      inner: { width: mpx(18), height: mpx(18) },
      icon: { width: mpx(11) },
      label: { paddingLeft: mpx(10), color: "var(--color-text)", fontSize: "var(--text-md)", fontWeight: 600 },
    }),
  },
  // The HUD line meter as a slider (shared.css .sl).
  Slider: {
    styles: () => ({
      track: { height: "var(--solrp-slider, calc(3 * var(--mpx)))", "&::before": { background: "var(--color-track)" } },
      bar: { background: "var(--color-text)" },
      thumb: {
        width: "var(--solrp-thumb, calc(12 * var(--mpx)))",
        height: "var(--solrp-thumb, calc(12 * var(--mpx)))",
        border: 0,
        background: "var(--color-text)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
      },
      label: {
        background: "var(--color-text)",
        color: "var(--color-ink)",
        fontFamily: "var(--font-display)",
        fontWeight: 800,
      },
      mark: { display: "none" },
      markLabel: { marginTop: mpx(6), fontSize: "var(--solrp-field-small)", fontWeight: "var(--solrp-field-small-weight)" as "inherit", color: "var(--solrp-field-label)" },
    }),
  },
  ColorInput: { styles: () => ({ dropdown }) },
  Popover: { styles: () => ({ dropdown }) },
  // The calendar's days are styled under the picker's name (Mantine's __staticSelector).
  DatePicker: { styles: () => ({ dropdown, ...calendar }) },
  DateRangePicker: { styles: () => ({ dropdown, ...calendar }) },

};
