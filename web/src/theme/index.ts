import { MantineThemeOverride } from "@mantine/core";
import { fieldComponents } from "../solrp/fields";
import "dayjs/locale/hu";

export const theme: MantineThemeOverride = {
  colorScheme: "dark",
  // SolRP: the font comes from design/tokens.css.
  fontFamily: "var(--font-ui)",
  // SolRP: Hungarian month and day names in the date pickers.
  datesLocale: "hu",
  shadows: { sm: "1px 1px 3px rgba(0, 0, 0, 0.5)" },
  components: {
    ...fieldComponents,
    Button: {
      styles: {
        root: {
          border: "none",
        },
      },
    },
  },
};
