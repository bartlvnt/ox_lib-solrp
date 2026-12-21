// SolRP: a list menu row from design/mockups/menuk.html ("Lista menü").
// The selected row is outlined in white and shows its description as a second line
// (stock ox_lib shows it in a tooltip beside the menu).
import React, { forwardRef } from "react";
import CustomCheckbox from "./CustomCheckbox";
import type { MenuItem } from "../../../typings";
import { Icon } from "../../../solrp/Icon";
import { ItemIcon } from "../../../solrp/ItemIcon";
import { Meter } from "../Meter";
import s from "../menu.module.css";

interface Props {
  item: MenuItem;
  index: number;
  scrollIndex: number;
  checked: boolean;
  selected: boolean;
}

const valueAt = (item: MenuItem, index: number) => {
  const value = item.values?.[index];
  return typeof value === "object" ? value : { label: value ?? "", description: undefined };
};

const ListItem = forwardRef<Array<HTMLDivElement | null>, Props>(({ item, index, scrollIndex, checked, selected }, ref) => {
  const scroll = Array.isArray(item.values) ? valueAt(item, scrollIndex) : undefined;
  const description = scroll?.description || item.description;

  return (
    <div
      tabIndex={index}
      className={`${s.row} ${selected ? s.on : ""}`}
      ref={(element: HTMLDivElement) => {
        // ox_lib keeps the row elements in this array to focus and scroll them.
        if (ref && "current" in ref && ref.current) ref.current[index] = element;
      }}
    >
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
