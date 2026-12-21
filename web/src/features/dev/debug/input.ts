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
          { type: "color", label: "Címke színe", default: "#ff8a3d" },
          { type: "date", label: "Nyitás napja", default: true },
        ],
      },
    },
  ]);
};
