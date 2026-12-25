// SolRP: the list menu as a dark glass card (design/mockups/menuk.html, "Lista menü").
// The logic and the NUI callbacks are ox_lib's; only the rendering changed: the card, or in the Játékmenü look the frame of Side.tsx.
import React, { useEffect, useRef, useState } from "react";
import { useNuiEvent } from "../../../hooks/useNuiEvent";
import ListItem from "./ListItem";
import Header from "./Header";
import FocusTrap from "focus-trap-react";
import { fetchNui } from "../../../utils/fetchNui";
import type { MenuPosition, MenuSettings } from "../../../typings";
import { Icon } from "../../../solrp/Icon";
import { useOverflowFade } from "../../../solrp/useOverflowFade";
import { play } from "../../../solrp/sounds";
import { useCorner } from "../useCorner";
import { useStyle } from "../../../solrp/useStyle";
import { Cap, Side } from "../Side";
import s from "../menu.module.css";

const POSITION_CLASS: Record<MenuPosition, string> = {
  "top-left": s.topLeft,
  "top-right": s.topRight,
  "bottom-left": s.bottomLeft,
  "bottom-right": s.bottomRight,
};

const ListMenu: React.FC = () => {
  const [menu, setMenu] = useState<MenuSettings>({
    position: "top-left",
    title: "",
    items: [],
  });
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);
  const [indexStates, setIndexStates] = useState<Record<number, number>>({});
  const [checkedStates, setCheckedStates] = useState<Record<number, boolean>>({});
  const listRefs = useRef<Array<HTMLDivElement | null>>([]);
  const firstRenderRef = useRef(false);
  const lebego = useStyle() === "lebego";
  const [turn, setTurn] = useState(0);
  const rowsRef = useRef<HTMLDivElement>(null);
  const fade = useOverflowFade(rowsRef, [visible, menu]);

  const closeMenu = (ignoreFetch?: boolean, keyPressed?: string, forceClose?: boolean) => {
    if (menu.canClose === false && !forceClose) return;
    setVisible(false);
    if (!ignoreFetch) {
      play("ui_close");
      fetchNui("closeMenu", keyPressed);
    }
  };

  const moveMenu = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === "Enter" && e.repeat) return; // held down since before the menu, or since the last pick
    if (firstRenderRef.current) firstRenderRef.current = false;
    if (e.code.startsWith("Arrow")) play("ui_select");
    else if (e.code === "Enter") play("ui_click");
    switch (e.code) {
      case "ArrowDown":
        setSelected((selected) => {
          if (selected >= menu.items.length - 1) return (selected = 0);
          return selected + 1;
        });
        break;
      case "ArrowUp":
        setSelected((selected) => {
          if (selected <= 0) return (selected = menu.items.length - 1);
          return selected - 1;
        });
        break;
      case "ArrowRight":
        if (Array.isArray(menu.items[selected].values))
          setIndexStates({
            ...indexStates,
            [selected]:
              indexStates[selected] + 1 <= menu.items[selected].values?.length! - 1 ? indexStates[selected] + 1 : 0,
          });
        break;
      case "ArrowLeft":
        if (Array.isArray(menu.items[selected].values))
          setIndexStates({
            ...indexStates,
            [selected]:
              indexStates[selected] - 1 >= 0 ? indexStates[selected] - 1 : menu.items[selected].values?.length! - 1,
          });

        break;
      case "Enter":
        if (!menu.items[selected]) return;
        if (menu.items[selected].checked !== undefined && !menu.items[selected].values) {
          return setCheckedStates({
            ...checkedStates,
            [selected]: !checkedStates[selected],
          });
        }
        fetchNui("confirmSelected", [selected, indexStates[selected]]).catch();
        if (menu.items[selected].close === undefined || menu.items[selected].close) setVisible(false);
        break;
    }
  };

  useEffect(() => {
    if (menu.items[selected]?.checked === undefined || firstRenderRef.current) return;
    const timer = setTimeout(() => {
      fetchNui("changeChecked", [selected, checkedStates[selected]]).catch();
    }, 100);
    return () => clearTimeout(timer);
  }, [checkedStates]);

  useEffect(() => {
    if (!menu.items[selected]?.values || firstRenderRef.current) return;
    const timer = setTimeout(() => {
      fetchNui("changeIndex", [selected, indexStates[selected]]).catch();
    }, 100);
    return () => clearTimeout(timer);
  }, [indexStates]);

  useEffect(() => {
    if (!menu.items[selected]) return;
    listRefs.current[selected]?.scrollIntoView({
      block: "nearest",
      inline: "start",
    });
    listRefs.current[selected]?.focus({ preventScroll: true });
    // debounces the callback to avoid spam
    const timer = setTimeout(() => {
      fetchNui("changeSelected", [
        selected,
        menu.items[selected].values
          ? indexStates[selected]
          : menu.items[selected].checked
            ? checkedStates[selected]
            : null,
        menu.items[selected].values ? "isScroll" : menu.items[selected].checked ? "isCheck" : null,
      ]).catch();
    }, 100);
    return () => clearTimeout(timer);
  }, [selected, menu]);

  useEffect(() => {
    if (!visible) return;

    const keyHandler = (e: KeyboardEvent) => {
      if (["Escape", "Backspace"].includes(e.code)) closeMenu(false, e.code);
    };

    window.addEventListener("keydown", keyHandler);

    return () => window.removeEventListener("keydown", keyHandler);
  }, [visible]);

  useNuiEvent("closeMenu", () => closeMenu(true, undefined, true));

  useNuiEvent("setMenu", (data: MenuSettings) => {
    firstRenderRef.current = true;
    if (!data.startItemIndex || data.startItemIndex < 0) data.startItemIndex = 0;
    else if (data.startItemIndex >= data.items.length) data.startItemIndex = data.items.length - 1;
    setSelected(data.startItemIndex);
    if (!data.position) data.position = "top-left";
    listRefs.current = [];
    setMenu(data);
    setTurn((n) => n + 1);
    setVisible(true);
    play("ui_open");
    const arrayIndexes: { [key: number]: number } = {};
    const checkedIndexes: { [key: number]: boolean } = {};
    for (let i = 0; i < data.items.length; i++) {
      if (Array.isArray(data.items[i].values)) arrayIndexes[i] = (data.items[i].defaultIndex || 1) - 1;
      else if (data.items[i].checked !== undefined) checkedIndexes[i] = data.items[i].checked || false;
    }
    setIndexStates(arrayIndexes);
    setCheckedStates(checkedIndexes);
    listRefs.current[data.startItemIndex]?.focus();
  });

  useCorner(visible && !!menu.position?.endsWith("right"));

  const current = menu.items[selected];
  const hasValues = Array.isArray(current?.values);
  const items = menu.items.map((item, index) => (
    <React.Fragment key={`menu-item-${index}`}>
      {item.label && (
        <ListItem
          index={index}
          item={item}
          scrollIndex={indexStates[index]}
          checked={checkedStates[index]}
          selected={index === selected}
          lebego={lebego}
          ref={listRefs}
        />
      )}
    </React.Fragment>
  ));

  if (lebego)
    return (
      <Side
        open={visible}
        side={menu.position?.endsWith("right") ? "right" : "left"}
        title={menu.title}
        turn={turn}
        list
        close={menu.canClose === false ? undefined : () => closeMenu(false, "Escape")}
        rows={rowsRef}
        keys={
          <>
            <span><Cap>↑</Cap><Cap>↓</Cap><span>Lépek</span></span>
            {hasValues && <span><Cap>←</Cap><Cap>→</Cap><span>Átállítom</span></span>}
            <span><Cap>Enter</Cap><span>{current?.checked !== undefined && !hasValues ? "Kapcsolom" : "Kiválasztom"}</span></span>
          </>
        }
      >
        <FocusTrap active={visible} focusTrapOptions={{ fallbackFocus: () => rowsRef.current!, allowOutsideClick: true }}>
          <div onKeyDown={moveMenu}>{items}</div>
        </FocusTrap>
      </Side>
    );

  if (!visible) return null;

  return (
    <div className={`${s.card} ${s.list} ${POSITION_CLASS[menu.position ?? "top-left"] ?? s.topLeft}`}>
      <Header title={menu.title} />
      <div ref={rowsRef} className={s.rows} onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => moveMenu(e)}>
        <FocusTrap active={visible}>
          <div>
            {items}
          </div>
        </FocusTrap>
      </div>
      {fade.bottom && (
        <div className={s.more}>
          <Icon name="chevron-down" />
        </div>
      )}
      <div className={s.hints}>
        <span className={s.hint}>
          <span className={`key ${s.smallKey}`}>↑ ↓</span>Váltás
        </span>
        {hasValues && (
          <span className={s.hint}>
            <span className={`key ${s.smallKey}`}>← →</span>Érték
          </span>
        )}
        <span className={s.hint}>
          <span className={`key ${s.smallKey}`}>Enter</span>Kiválaszt
        </span>
        {menu.canClose !== false && (
          <span className={s.hint}>
            <span className={`key ${s.smallKey}`}>Esc</span>Vissza
          </span>
        )}
      </div>
    </div>
  );
};

export default ListMenu;
