import { IconProp } from "@fortawesome/fontawesome-svg-core";

export interface RadialMenuItem {
  icon: string | IconProp;
  label: string;
  isMore?: boolean;
  menu?: string;
  /** SolRP: a line about it for the middle of the wheel, if the script gives one. */
  description?: string;
  /** SolRP: the first labels of its submenu (radial.lua). */
  inside?: string[];
  iconWidth?: number;
  iconHeight?: number;
}
