import { NotificationProps } from "../../../typings";
import { debugData } from "../../../utils/debugData";

// SolRP: Hungarian sample notifications. They arrive one after another to show the queue.
const samples: NotificationProps[] = [
  { title: "LS Központi Bank", description: "Megérkezett a fizetésed", type: "success", icon: "bank", value: "+$500" },
  { title: "Szerelőműhely", description: "A jármű javítása elkészült" },
  { title: "Bírság", description: "Gyorshajtásért megbírságoltak", type: "error", value: "-$250" },
  { title: "Üzemanyag", description: "Kevés a benzin, **12%** maradt", type: "warning" },
  { description: "Csak leírás, cím nélkül: így néz ki egy rövid üzenet." },
  // A Font Awesome icon from another script still renders, in the text color.
  { title: "Rendőrség", description: "Egy egység úton van hozzád", icon: "car" },
];

export const debugCustomNotification = () => {
  // The queue holds at most 5, so the last sample arrives after the first one has left.
  samples.forEach((data, i) =>
    debugData<NotificationProps>([{ action: "notify", data }], i < 5 ? 200 + i * 100 : 6000),
  );
};

// The same id replaces a notification that is still shown or waiting.
export const debugNotificationUpdate = () => {
  debugData<NotificationProps>([{ action: "notify", data: { id: "fuel", title: "Tankolás", description: "Eddig 10 liter" } }], 200);
  debugData<NotificationProps>([{ action: "notify", data: { id: "fuel", title: "Tankolás", description: "Kész: 42 liter", type: "success", value: "-$84" } }], 1500);
};
