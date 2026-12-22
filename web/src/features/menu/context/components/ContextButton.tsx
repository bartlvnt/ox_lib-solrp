// SolRP: a context menu row from design/mockups/menuk.html ("Helyi menü"): icon square,
// title and description, arrow. The hovered row is outlined in white and its icon square
// turns white. Clicks go to ox_lib exactly as before.
import ReactMarkdown from "react-markdown";
import { ContextMenuProps, Option } from "../../../../typings";
import { fetchNui } from "../../../../utils/fetchNui";
import { Icon } from "../../../../solrp/Icon";
import { ItemIcon } from "../../../../solrp/ItemIcon";
import { Meter } from "../../Meter";
import { play } from "../../../../solrp/sounds";
import s from "../../menu.module.css";

const openMenu = (id: string | undefined) => {
  fetchNui<ContextMenuProps>("openContext", { id: id, back: false });
};

const clickContext = (id: string) => {
  fetchNui("clickContext", id);
};

interface Props {
  option: [string, Option];
  hovered: boolean;
  onHover: (key: string | null, element: HTMLElement | null) => void;
}

const ContextButton: React.FC<Props> = ({ option, hovered, onHover }) => {
  const [buttonKey, button] = option;
  const active = !button.disabled && !button.readOnly;
  const showArrow = (button.menu || button.arrow) && button.arrow !== false;
  const hasTitle = button.title || Number.isNaN(+buttonKey);

  return (
    <div
      role="button"
      tabIndex={-1}
      aria-disabled={button.disabled}
      className={[
        s.row,
        s.contextRow,
        hovered && active ? s.on : "",
        button.readOnly ? s.readOnly : "",
        button.disabled ? s.disabled : "",
      ].join(" ")}
      onMouseEnter={(e) => onHover(buttonKey, e.currentTarget)}
      onMouseLeave={() => onHover(null, null)}
      onClick={() => {
        if (!active) return;
        play("ui_click");
        if (button.menu) openMenu(button.menu);
        else clickContext(buttonKey);
      }}
    >
      {button.icon && (
        <span className={s.avatar}>
          <ItemIcon icon={button.icon} animation={button.iconAnimation} />
        </span>
      )}
      <div className={s.body}>
        {hasTitle && (
          <div className={s.name}>
            <ReactMarkdown>{button.title || buttonKey}</ReactMarkdown>
          </div>
        )}
        {button.description && (
          <div className={s.sub}>
            <ReactMarkdown>{button.description}</ReactMarkdown>
          </div>
        )}
        {button.progress !== undefined && <Meter value={button.progress} />}
      </div>
      {showArrow && (
        <span className={s.end}>
          <Icon name="chevron-right" />
        </span>
      )}
    </div>
  );
};

export default ContextButton;
