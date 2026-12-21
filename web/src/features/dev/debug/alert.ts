import { debugData } from "../../../utils/debugData";
import { AlertProps } from "../../../typings";

// SolRP sample: the "Megerősítő ablak" of design/mockups/interakciok.html.
export const debugAlertDanger = () => {
  debugData<AlertProps>([
    {
      action: "sendAlert",
      data: {
        header: "Biztosan kirúgod?",
        content: "**Leo Brandt** elveszíti a munkáját a Mirror Park Műhelyben. A heti bérét még megkapja.",
        centered: true,
        cancel: true,
        danger: true,
        labels: { confirm: "Kirúgás" },
      },
    },
  ]);
};

// A reversible decision: the confirm button is the gradient main button.
export const debugAlert = () => {
  debugData<AlertProps>([
    {
      action: "sendAlert",
      data: {
        header: "Számla fizetése",
        content: "Mirror Park Műhely: fékcsere és olajcsere.\n\n| Tétel | Összeg |\n|---|---|\n| Fékbetét | $320 |\n| Olaj | $130 |",
        centered: true,
        cancel: true,
        labels: { confirm: "Fizetés $450", cancel: "Később" },
      },
    },
  ]);
};
