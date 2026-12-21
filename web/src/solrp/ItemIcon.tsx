// An icon given by another script: a SolRP line icon if we have one with that name,
// an image if it is a URL, otherwise the Font Awesome icon ox_lib always supported.
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import LibIcon, { type IconAnimation } from "../components/LibIcon";
import { isIconUrl } from "../utils/isIconUrl";
import { Icon, isIconName } from "./Icon";

interface Props {
  icon: IconProp | string;
  animation?: IconAnimation;
  className?: string;
}

export function ItemIcon({ icon, animation, className }: Props) {
  if (isIconName(icon)) return <Icon name={icon} className={className} />;
  if (typeof icon === "string" && isIconUrl(icon)) return <img src={icon} alt="" className={className} />;
  return <LibIcon icon={icon as IconProp} fixedWidth animation={animation} className={className} />;
}
