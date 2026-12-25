// SolRP: a list menu row from design/mockups/menuk.html ("Lista menü").
// The selected row is outlined in white and shows its description as a second line
// (stock ox_lib shows it in a tooltip beside the menu).
import React, { forwardRef } from "react";
import CustomCheckbox from "./CustomCheckbox";
import type { MenuItem } from "../../../typings";
import { Icon } from "../../../solrp/Icon";
import { ItemIcon } from "../../../solrp/ItemIcon";
import { Meter } from "../Meter";
import { Bar, signOf } from "../Side";
import s from "../menu.module.css";
import l from "../side.module.css";

interface Props {
  item: MenuItem;
  index: number;
  scrollIndex: number;
  checked: boolean;
  selected: boolean;
  lebego?: boolean;
}

const valueAt = (item: MenuItem, index: number) => {
  const value = item.values?.[index];
  return typeof value === "object" ? value : { label: value ?? "", description: undefined };
};

const ListItem = forwardRef<Array<HTMLDivElement | null>, Props>(({ item, index, scrollIndex, checked, selected, lebego }, ref) => {
  const scroll = Array.isArray(item.values) ? valueAt(item, scrollIndex) : undefined;
  const description = scroll?.description || item.description;

  const keep = (element: HTMLDivElement) => {
    // ox_lib keeps the row elements in this array to focus and scroll them.
    if (ref && "current" in ref && ref.current) ref.current[index] = element;
  };

  if (lebego)
    return (
      <div tabIndex={index} className={`${l.row} ${selected ? l.on : ""}`} ref={keep}>
        {item.icon && <span className={signOf(item.icon)}><ItemIcon icon={item.icon} animation={item.iconAnimation} /></span>}
        <div className={l.body}>
          <div className={l.name}>{item.label}</div>
          {selected && description && <div className={l.sub}>{description}</div>}
          {item.progress !== undefined && <Bar value={item.progress} />}
        </div>
        {scroll ? (
          <span className={l.value}><Icon name="chevron-left" />{scroll.label}<Icon name="chevron-right" /></span>
        ) : item.checked !== undefined ? (
          <span className={`${l.switch} ${checked ? l.yes : ""}`} role="checkbox" aria-checked={checked} aria-label={item.label}><i /></span>
        ) : null}
      </div>
    );

  return (
    <div tabIndex={index} className={`${s.row} ${selected ? s.on : ""}`} ref={keep}>
      {item.icon && (
        <span className={s.icon}>
          <ItemIcon icon={item.icon} animation={item.iconAnimation} />
        </span>
      )}
      <div className={s.body}>
        <div className={s.name}>{item.label}</div>
        {selected && description && <div className={s.sub}>{description}</div>}
        {item.progress !== undefined && <Meter value={item.progress} />}
      </div>
      {scroll ? (
        <span className={s.end}>
          <Icon name="chevron-left" />
          {scroll.label}
          <Icon name="chevron-right" />
        </span>
      ) : item.checked !== undefined ? (
        <span className={s.end}>
          <CustomCheckbox checked={checked} />
        </span>
      ) : null}
    </div>
  );
});

export default React.memo(ListItem);
