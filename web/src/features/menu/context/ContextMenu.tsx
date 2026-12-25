// SolRP: the context menu as a dark glass card (design/mockups/menuk.html, "Helyi menü").
// The logic and the NUI callbacks are ox_lib's; only the rendering changed. In the Játékmenü look: SideContext.tsx.
import { useNuiEvent } from "../../../hooks/useNuiEvent";
import { useEffect, useRef, useState } from "react";
import { useOverflowFade } from "../../../solrp/useOverflowFade";
import { ContextMenuPosition, ContextMenuProps } from "../../../typings";
import ContextButton from "./components/ContextButton";
import { Icon } from "../../../solrp/Icon";
import { fetchNui } from "../../../utils/fetchNui";
import HeaderButton from "./components/HeaderButton";
import Details from "./components/Details";
import ScaleFade from "../../../transitions/ScaleFade";
import { CardTitle } from "../../../solrp/Title";
import { play } from "../../../solrp/sounds";
import { useCorner } from "../useCorner";
import { useStyle } from "../../../solrp/useStyle";
import { SideContext } from "./SideContext";
import s from "../menu.module.css";

const POSITION_CLASS: Record<ContextMenuPosition, string> = {
  "top-left": s.topLeft,
  "top-right": s.topRight,
  "bottom-left": s.bottomLeft,
  "bottom-right": s.bottomRight,
};

const openMenu = (id: string | undefined) => {
  fetchNui<ContextMenuProps>("openContext", { id: id, back: true });
};

const ContextMenu: React.FC = () => {
  const lebego = useStyle() === "lebego";
  const [turn, setTurn] = useState(0); // every menu that comes is a new one, the same twice too
  const [visible, setVisible] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuProps>({
    title: "",
    options: { "": { description: "", metadata: [] } },
  });
  const [hover, setHover] = useState<{ key: string; top: number } | null>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const fade = useOverflowFade(rowsRef, [visible, contextMenu]);

  const closeContext = () => {
    if (contextMenu.canClose === false) return;
    setVisible(false);
    play("ui_close");
    fetchNui("closeContext");
  };

  // Hides the context menu on ESC
  useEffect(() => {
    if (!visible || lebego) return; // SideContext.tsx has its own keys

    const keyHandler = (e: KeyboardEvent) => {
      if (["Escape"].includes(e.code)) closeContext();
    };

    window.addEventListener("keydown", keyHandler);

    return () => window.removeEventListener("keydown", keyHandler);
  }, [visible, lebego]);

  useNuiEvent("hideContext", () => setVisible(false));

  useNuiEvent<ContextMenuProps>("showContext", async (data) => {
    if (visible && !lebego) {
      setVisible(false);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    setHover(null);
    setContextMenu(data);
    setTurn((n) => n + 1);
    setVisible(true);
    if (!visible) play("ui_open");
  });

  // ox_lib's default is the right side of the screen.
  const position = contextMenu.position ?? "top-right";
  useCorner(visible && !lebego && position.endsWith("right"));
  const options = Object.entries(contextMenu.options);
  const hovered = hover ? options.find(([key]) => key === hover.key)?.[1] : undefined;

  if (lebego) return <SideContext menu={contextMenu} open={visible} turn={turn} onClose={closeContext} />;

  return (
    <div className={POSITION_CLASS[position] ?? s.topRight}>
      <ScaleFade visible={visible}>
        <div className={`${s.card} ${s.context}`}>
          <div className={s.head}>
            {contextMenu.menu && (
              <HeaderButton icon="chevron-left" label="Vissza" handleClick={() => openMenu(contextMenu.menu)} />
            )}
            <CardTitle text={contextMenu.title} className={s.title} />
            <HeaderButton icon="close" label="Bezárás" canClose={contextMenu.canClose} handleClick={closeContext} />
          </div>
          <div ref={rowsRef} className={s.rows} onScroll={() => setHover(null)}>
            {options.map((option, index) => (
              <ContextButton
                option={option}
                key={`context-item-${index}`}
                hovered={hover?.key === option[0]}
                onHover={(key, element) =>
                  setHover(key && element ? { key, top: element.offsetTop - element.parentElement!.scrollTop } : null)
                }
              />
            ))}
          </div>
          {fade.bottom && (
            <div className={s.more}>
              <Icon name="chevron-down" />
            </div>
          )}
          {hovered && hover && (
            <Details option={hovered} top={hover.top} side={position.endsWith("right") ? "left" : "right"} />
          )}
        </div>
      </ScaleFade>
    </div>
  );
};

export default ContextMenu;
