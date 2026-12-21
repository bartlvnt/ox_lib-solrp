import { Icon } from "../../../solrp/Icon";
import s from "../menu.module.css";

// SolRP: new element (no mockup yet): a key-cap sized square, white with a dark tick when on.
const CustomCheckbox: React.FC<{ checked: boolean }> = ({ checked }) => (
  <span className={`${s.check} ${checked ? s.checked : ""}`} role="checkbox" aria-checked={checked}>
    {checked && <Icon name="tick" />}
  </span>
);

export default CustomCheckbox;
