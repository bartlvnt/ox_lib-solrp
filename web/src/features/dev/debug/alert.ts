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

/** docs/uj-feluletek-7/47-kerdes.jpg */
export const debugAlertKey = () => {
  debugData<AlertProps>([
    {
      action: "sendAlert",
      data: {
        header: "Odaadod a kulcsot?",
        content: "A Corvo GT kulcsa a 31-es játékosé lesz. Ő is ki tudja majd nyitni, és el tudja vinni az autót. A tiéd nálad marad.",
        picture: "car_key",
        cancel: true,
        labels: { confirm: "Odaadom", cancel: "Mégsem" },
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
        picture: "invoice",
        content: "Mirror Park Műhely: fékcsere és olajcsere.\n\n| Tétel | Összeg |\n|---|---|\n| Fékbetét | $320 |\n| Olaj | $130 |",
        centered: true,
        cancel: true,
        labels: { confirm: "Fizetés $450", cancel: "Később" },
      },
    },
  ]);
};
