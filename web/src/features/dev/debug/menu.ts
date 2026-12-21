import { debugData } from "../../../utils/debugData";
import { MenuSettings } from "../../../typings";

// SolRP: the "Lista menü" from design/mockups/menuk.html, plus the other row types ox_lib has.
const vehicleMenu = (startItemIndex = 0): MenuSettings => ({
  title: "Jármű",
  startItemIndex,
  items: [
    { label: "Motor", values: ["Jár", "Áll"], description: "Indítás és leállítás" },
    { label: "Ajtók", values: ["Zárva", "Nyitva"] },
    { label: "Ablakok", values: ["Fent", "Lent"] },
    { label: "Csomagtartó", description: "Kinyitja a csomagtartót" },
    { label: "Ülés melegítése", checked: true },
    { label: "Vészvillogó", checked: false },
    { label: "Üzemanyag", progress: 64, icon: "drop", description: "64% · kb. 180 km" },
    { label: "Olajszint", progress: 18, icon: "alert", description: "Alacsony: olajcsere ajánlott" },
    { label: "Motorháztető" },
  ],
});

export const debugMenu = () => {
  debugData<MenuSettings>([{ action: "setMenu", data: vehicleMenu() }]);
};

// The same menu with a checkbox row selected, scrolled down.
export const debugMenuScrolled = () => {
  debugData<MenuSettings>([{ action: "setMenu", data: vehicleMenu(6) }]);
};
