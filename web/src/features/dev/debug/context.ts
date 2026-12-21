import { ContextMenuProps } from "../../../typings";
import { debugData } from "../../../utils/debugData";

// SolRP: the "Helyi menü" from design/mockups/menuk.html, plus the other option types ox_lib has.
export const debugContext = () => {
  debugData<ContextMenuProps>([
    {
      action: "showContext",
      data: {
        title: "Szerelő műhely",
        options: [
          {
            title: "Jármű javítása",
            description: "Motor és karosszéria",
            icon: "wrench",
            arrow: true,
            metadata: [
              { label: "Karosszéria", value: "55%", progress: 55 },
              { label: "Motor", value: "100%", progress: 100 },
              { label: "Olaj", value: "11%", progress: 11 },
            ],
          },
          { title: "Tuning", description: "Teljesítmény és kinézet", icon: "car", menu: "tuning" },
          { title: "Számla kiállítása", description: "A legközelebbi játékosnak", icon: "invoice", arrow: true },
          {
            title: "Raktár",
            description: "Alkatrészek: 12 db",
            icon: "box",
            progress: 40,
            metadata: { Fékbetét: "4 db", Olajszűrő: "6 db", Gumi: "2 db" },
          },
          { title: "Szolgálat vége", description: "Kilépés a műszakból", icon: "lock" },
          { title: "Bérszámfejtés", description: "Csak a tulajdonos érheti el", icon: "bank", disabled: true },
          { title: "Nyitvatartás: 8–22", description: "Csak tájékoztatás", readOnly: true },
        ],
      },
    },
  ]);
};

// A submenu: it has a back button because it names its parent ("menu").
export const debugContextSub = () => {
  debugData<ContextMenuProps>([
    {
      action: "showContext",
      data: {
        title: "Tuning",
        menu: "szerelo",
        options: [
          { title: "Motor", description: "3. fokozat · $12 000", icon: "wrench", arrow: true },
          { title: "Fék", description: "2. fokozat · $6 500", icon: "car", arrow: true },
          { title: "Fényezés", description: "Szín és fény", arrow: true },
        ],
      },
    },
  ]);
};
