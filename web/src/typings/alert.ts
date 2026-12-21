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
  /** SolRP: an irreversible decision; the confirm button is red outlined. */
  danger?: boolean;
}
