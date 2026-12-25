import { NotificationProps } from "../../../typings";
import { debugData } from "../../../utils/debugData";

// SolRP: Hungarian sample notifications. They arrive one after another to show the queue.
const samples: NotificationProps[] = [
  { title: "Ironleaf", description: "Megérkezett a fizetésed", type: "success", icon: "bank", value: "+$500" },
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

/** design/targyak/kepernyok/45.jpg, and two more that wait. */
export const debugNotificationFour = () => {
  const four: NotificationProps[] = [
    { title: "Várakozó 2", description: "Ez a hatodik" },
    { title: "Várakozó 1", description: "Ez az ötödik" },
    { title: "Fizetés", description: "Crankjaw műhely", type: "success", icon: "bank", value: "+$500" },
    { title: "Kevés a benzin", description: "Még nagyjából 20 kilométer", type: "warning", icon: "gas-pump", value: "12%" },
    { title: "Elsősegélyt kaptál", description: "Már 5 van nálad", icon: "medkit" },
    { title: "Elena Vasquez", description: "Szuper, tíz perc és ott vagyok.", icon: "message" },
  ];
  four.reverse().forEach((data, i) => debugData<NotificationProps>([{ action: "notify", data }], 100 + i * 20));
};

/** Long words: more than three lines are cut, and the stack still ends over the speed. */
export const debugNotificationLong = () => {
  const text = "A járművedet szabálytalan parkolás miatt elszállították. A lefoglalt autók telepén, személyivel és a díj befizetése után veheted át. Ha nem jössz érte egy héten belül, elárverezzük.";
  for (let i = 1; i <= 5; i++) debugData<NotificationProps>([{ action: "notify", data: { title: `Los Santos Rendőrség, ${i}. felszólítás`, description: text, type: "error", value: "-$1 250", duration: 60000 } }], 100 + i * 20);
};

/** design/targyak/kepernyok/61.jpg: what came and what went; with `many` more than three, and a notice under them. */
export const debugThings = (many = false) => {
  const things: NonNullable<NotificationProps["item"]>[] = [{ name: "bandage", label: "Kötszer", count: 1 }, { name: "money", label: "Készpénz", count: 36, out: true }, { name: "bandage", label: "Kötszer", count: 1 }];
  if (many) things.push({ name: "water", label: "Northmelt víz", count: 3 }, { name: "nincs_kep", label: "Szétszerelt, rozsdás karburátor a régi teherautóból", count: 1 }, { name: "radio", label: "Rádió", count: 1, out: true });
  things.forEach((item, i) => debugData<NotificationProps>([{ action: "notify", data: { item } }], 200 + i * 30));
  if (many) debugData<NotificationProps>([{ action: "notify", data: { title: "Elena Vasquez", description: "Szuper, tíz perc és ott vagyok.", icon: "message" } }], 400);
};
