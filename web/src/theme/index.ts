import { MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = {
  colorScheme: "dark",
  // SolRP: the font comes from design/tokens.css.
  fontFamily: "var(--font-ui)",
  shadows: { sm: "1px 1px 3px rgba(0, 0, 0, 0.5)" },
  components: {
    Button: {
      styles: {
        root: {
          border: "none",
        },
      },
    },
  },
};
