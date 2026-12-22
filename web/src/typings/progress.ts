export interface CircleProgressbarProps {
  label?: string;
  duration: number;
  position?: "middle" | "bottom";
  percent?: boolean;
  /** SolRP: the key that stops it, when it can be stopped. */
  cancel?: string;
}

export interface ProgressbarProps {
  label: string;
  duration: number;
  cancel?: string;
}
