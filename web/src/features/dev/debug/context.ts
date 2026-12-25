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

/** docs/uj-feluletek-8/62-helyi-menu.jpg */
export const debugContextPlan = () => {
  debugData<ContextMenuProps>([{ action: "showContext", data: { title: "Szerelő\u00adműhely", options: [
    { title: "Tuning", description: "Teljesítmény és kinézet", icon: "car", menu: "tuning" },
    { title: "Javítás", description: "Motor és karosszéria", icon: "wrench", arrow: true },
    { title: "Számla", description: "A melletted állónak", icon: "invoice", arrow: true },
    { title: "Raktár", description: "12 alkatrész van bent", icon: "box", arrow: true },
    { title: "Bérek", description: "Csak a tulajdonos éri el", icon: "bank", disabled: true },
  ] } }]);
};

/** Thirty long rows, at the left, and a title of many words. */
export const debugContextLong = () => {
  debugData<ContextMenuProps>([{ action: "showContext", data: { title: "Büntetések: Maximilian-Alexander Featherstonehaugh", position: "top-left", menu: "elozo", options: Array.from({ length: 30 }, (_, i) => ({
    title: i % 3 ? `${i + 1}. figyelmeztetés` : `${i + 1}. Szabálytalan parkolás a Los Santos International Freeway lehajtójánál`, description: "12. 24. 18:42, Szentgyörgyi-Kovács Boglárka, a tárgyalás eredménye még nincs rögzítve", readOnly: i % 2 === 0, icon: i % 4 ? undefined : "alert",
    image: i === 1 ? "nui://nincs/ilyen.png" : undefined,
  })) } }]);
};

/** Nothing to press. */
export const debugContextEmpty = () => {
  debugData<ContextMenuProps>([{ action: "showContext", data: { title: "Mentőhívások", options: [{ title: "Most nincs hívás", description: "Ha valaki segítséget kér, itt látod.", readOnly: true, icon: "heart" }] } }]);
};
