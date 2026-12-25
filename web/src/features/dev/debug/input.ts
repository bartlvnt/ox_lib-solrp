import { debugData } from "../../../utils/debugData";
import type { InputProps } from "../../../typings";

// SolRP sample: the "Párbeszédablak" of design/mockups/menuk.html.
export const debugInput = () => {
  debugData<InputProps>([
    {
      action: "openDialog",
      data: {
        heading: "Számla kiállítása",
        rows: [
          { type: "number", label: "Összeg", default: 450, min: 1, max: 100000, icon: "dollar-sign", required: true },
          { type: "input", label: "Megjegyzés", placeholder: "Pl. fékcsere, olajcsere" },
        ],
      },
    },
  ]);
};

// Every field type ox_lib supports, to check the shared field look.
export const debugInputAll = () => {
  debugData<InputProps>([
    {
      action: "openDialog",
      data: {
        heading: "Raktár szekrény",
        options: { size: "md" },
        rows: [
          { type: "input", label: "Szekrény neve", placeholder: "Pl. Alkatrészek", description: "A tulajdonos látja a listában" },
          { type: "input", label: "PIN-kód", password: true, icon: "lock", default: "4821" },
          {
            type: "select",
            label: "Hozzáférés",
            default: "staff",
            options: [
              { value: "owner", label: "Csak a tulajdonos" },
              { value: "staff", label: "Minden dolgozó" },
              { value: "all", label: "Bárki" },
            ],
          },
          {
            type: "multi-select",
            label: "Rangok",
            default: ["mechanic", "boss"],
            options: [
              { value: "trainee", label: "Gyakornok" },
              { value: "mechanic", label: "Szerelő" },
              { value: "boss", label: "Főnök" },
            ],
          },
          { type: "number", label: "Férőhely", default: 40, min: 10, max: 120, icon: "box" },
          { type: "slider", label: "Súlyhatár (kg)", default: 60, min: 10, max: 200, step: 10 },
          { type: "textarea", label: "Leírás", placeholder: "Mit tárolunk itt?", autosize: true },
          { type: "checkbox", label: "Naplózza, ki mit vett ki", checked: true },
          { type: "color", label: "Címke színe", default: "#3fa9c9" },
          { type: "date", label: "Nyitás napja", default: true },
        ],
      },
    },
  ]);
};

/** rp-szerver design/targyak/kepernyok/64.jpg */
export const debugInputPlan = () => {
  debugData<InputProps>([{ action: "openDialog", data: {
    heading: "Új szekrény",
    options: { text: "A műhely dolgozói innen vehetnek ki alkatrészt. Később bármikor átállíthatod.", form: "Szekrény adatlap", confirm: "Létrehozom" },
    rows: [
      { type: "input", label: "A szekrény neve", default: "Alkatrészek", max: 24, required: true },
      { type: "input", label: "PIN-kód (négy szám)", password: true, default: "4821", min: 4, max: 4 },
      { type: "select", label: "Ki nyithatja", default: "staff", required: true, options: [{ value: "owner", label: "Csak én" }, { value: "staff", label: "Minden dolgozó" }, { value: "all", label: "Bárki" }] },
      { type: "slider", label: "Mennyi fér bele (kg)", default: 120, min: 10, max: 200, step: 10 },
      { type: "checkbox", label: "Naplózza, ki mit vett ki", checked: true },
    ],
  } }]);
};
/** Nothing is filled in, and a long question: sent at once, every fault is told. */
export const debugInputEmpty = () => {
  debugData<InputProps>([{ action: "openDialog", data: {
    heading: "Lefoglalás a Los Santos International Freeway mellett",
    rows: [
      { type: "input", label: "Az ok", min: 5, max: 60, required: true, description: "A tulajdonos is olvassa." },
      { type: "number", label: "Kiváltási díj ($250–2 500)", min: 250, max: 2500, required: true },
      { type: "select", label: "Hova viszik", required: true, options: [{ value: "a", label: "Déli lerakat" }, { value: "b", label: "Kikötő" }] },
      { type: "checkbox", label: "Láttam a jogosítványát", required: true },
      { type: "multi-select", label: "Mit találtál benne", options: [{ value: "a", label: "Fegyver" }, { value: "b", label: "Lopott holmi" }] },
      { type: "date-range", label: "Mettől meddig" }, { type: "time", label: "Mikor" }, { type: "color", label: "A színe" },
    ],
  } }]);
};
/** One field, as most of ours are. */
export const debugInputOne = () => {
  debugData<InputProps>([{ action: "openDialog", data: { heading: "Csengetés", options: { form: "Kapucsengő", text: "Ha bent vannak, beengedhetnek.", confirm: "Csengetek" }, rows: [{ type: "number", label: "Szoba száma", min: 1, max: 20, required: true }] } }]);
};
