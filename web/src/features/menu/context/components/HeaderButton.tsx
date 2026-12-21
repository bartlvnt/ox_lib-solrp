import { Icon, type IconName } from "../../../../solrp/Icon";
import s from "../../menu.module.css";

interface Props {
  icon: IconName;
  label: string;
  canClose?: boolean;
  handleClick: () => void;
}

// SolRP: a quiet icon button in the card's header (back, close).
const HeaderButton: React.FC<Props> = ({ icon, label, canClose, handleClick }) => (
  <button type="button" className={s.headButton} disabled={canClose === false} onClick={handleClick} aria-label={label}>
    <Icon name={icon} />
  </button>
);

export default HeaderButton;
