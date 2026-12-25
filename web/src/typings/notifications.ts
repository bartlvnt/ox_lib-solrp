import { ToastPosition } from "react-hot-toast";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { Sx } from "@mantine/core";
import { IconAnimation } from "../components/LibIcon";

export interface NotificationProps {
  style?: Sx;
  description?: string;
  title?: string;
  duration?: number;
  showDuration?: boolean;
  icon?: IconProp;
  iconColor?: string;
  iconAnimation?: IconAnimation;
  position?: ToastPosition | "top" | "bottom" | "center-right" | "center-left";
  id?: number | string;
  type?: string;
  alignIcon?: "top" | "center";
  /** SolRP: amount on the right, e.g. "+$500". "+" is green, "-" white (red on an error). */
  value?: string;
  /** SolRP: a thing that came into the pockets or went out of them, instead of all the others: a small plate (Things.tsx). `picture`: the name of its picture. */
  item?: { name: string; label: string; count: number; out?: boolean; picture?: string };
}
