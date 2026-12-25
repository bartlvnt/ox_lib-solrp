// SolRP: ox_lib's alert dialog as the "Megerősítő ablak" (design/mockups/interakciok.html).
// The NUI messages and the "confirm"/"cancel" answers are ox_lib's.
// SolRP additions:
// - `danger: true` marks an irreversible decision: the confirm button is red outlined, with a warning sign,
//   instead of the gradient (lib.alertDialog forwards unknown fields to the NUI unchanged);
// - Enter confirms, as the key hint says (Esc cancels, as in stock ox_lib).
// In the Játékmenü look it is no window at all: Ask.tsx.
import { Modal } from "@mantine/core";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import { useLocales } from "../../providers/LocaleProvider";
import remarkGfm from "remark-gfm";
import type { AlertProps } from "../../typings";
import { CardTitle } from "../../solrp/Title";
import { modalStyles, modalWidth } from "../../solrp/modal";
import { Icon } from "../../solrp/Icon";
import { play } from "../../solrp/sounds";
import { useStyle } from "../../solrp/useStyle";
import { Ask } from "./Ask";
import s from "./dialog.module.css";

const AlertDialog: React.FC = () => {
  const { locale } = useLocales();
  const lebego = useStyle() === "lebego";
  const [asked, setAsked] = useState(0); // a new question starts anew
  const [opened, setOpened] = useState(false);
  const [dialogData, setDialogData] = useState<AlertProps>({
    header: "",
    content: "",
  });

  const closeAlert = (button: string) => {
    setOpened(false);
    play(button === "confirm" ? "ui_click" : "ui_close");
    fetchNui("closeAlert", button);
  };

  useNuiEvent("sendAlert", (data: AlertProps) => {
    setDialogData(data);
    setAsked((n) => n + 1);
    setOpened(true);
    play("ui_open");
  });

  useNuiEvent("closeAlertDialog", () => {
    setOpened(false);
  });

  useEffect(() => {
    if (!opened || lebego) return; // Ask.tsx has its own
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Enter" && e.code !== "NumpadEnter") return;
      // Without this, Enter would also click the focused button: two answers for one dialog.
      e.preventDefault();
      closeAlert("confirm");
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [opened, lebego]);

  if (lebego)
    return (
      <AnimatePresence>
        {opened && (
          <motion.div key={asked} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.13 } }}>
            <Ask data={dialogData} onAnswer={closeAlert} />
          </motion.div>
        )}
      </AnimatePresence>
    );

  const confirmClass = dialogData.danger ? s.danger : s.primary;

  return (
    <Modal
      opened={opened}
      centered={dialogData.centered}
      size={modalWidth(dialogData.size ?? "xs")}
      overflow={dialogData.overflow ? "inside" : "outside"}
      closeOnClickOutside={false}
      onClose={() => {
        setOpened(false);
        closeAlert("cancel");
      }}
      withCloseButton={false}
      exitTransitionDuration={150}
      transition="fade"
      styles={modalStyles}
    >
      <CardTitle text={dialogData.header} className={s.title} />
      <div className={s.content}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{dialogData.content}</ReactMarkdown>
      </div>
      <div className={s.buttons}>
        {dialogData.cancel && (
          <button type="button" className={`${s.button} ${s.ghost}`} onClick={() => closeAlert("cancel")}>
            {dialogData.labels?.cancel || locale.ui.cancel}
          </button>
        )}
        <button type="button" className={`${s.button} ${confirmClass}`} onClick={() => closeAlert("confirm")}>
          {dialogData.danger && <Icon name="alert" />}
          {dialogData.labels?.confirm || locale.ui.confirm}
        </button>
      </div>
      <div className={s.hints}>
        {dialogData.cancel && (
          <span className={s.hint}>
            <span className={`key ${s.smallKey}`}>Esc</span>
            {dialogData.labels?.cancel || locale.ui.cancel}
          </span>
        )}
        <span className={s.hint}>
          <span className={`key ${s.smallKey}`}>Enter</span>
          {dialogData.labels?.confirm || locale.ui.confirm}
        </span>
      </div>
    </Modal>
  );
};

export default AlertDialog;
