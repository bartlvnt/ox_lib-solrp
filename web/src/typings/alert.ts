export interface AlertProps {
  header: string;
  content: string;
  centered?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  overflow?: boolean;
  cancel?: boolean;
  labels?: {
    cancel?: string;
    confirm?: string;
  };
  /** SolRP: an irreversible decision; the confirm button is red, and in the Játékmenü look it cannot be pressed in the first half second. */
  danger?: boolean;
  /** SolRP: an item (ox_inventory's name) whose picture stands over the question, in the Játékmenü look. */
  picture?: string;
}
