# ox_lib – SolRP felület

Ez az [overextended/ox_lib](https://github.com/overextended/ox_lib) módosított változata a SolRP szerverhez. **Csak a felület (`web/`) változott**, a Lua-logika a gyári. Minden script, amely ox_libet hív, így a SolRP kinézetét kapja.

- Alap: **v3.43.2**. A mi változtatásaink a `premium-ui` ágon vannak (a korábbi állapotok: `lebego`, `solrp`).
- A dizájn forrása nem itt van, hanem a SolRP szerver repójában (`design/DESIGN.md`, `design/tokens.css`).
- Licenc: az ox_lib LGPL-3.0, ez a módosított változat is (`../LICENSE`).

## Mi változott

| Hely | Változás |
|---|---|
| `src/solrp/design/` | A SolRP tokenek és betűk másolata. Ne kézzel szerkeszd, hanem a `scripts/sync-design.mjs` futtatásával frissítsd. |
| `src/solrp/` | Közös alapstílus (`base.css`) és vonalas ikonok (`Icon.tsx`). |
| `src/main.tsx`, `src/theme/index.ts` | A tokenek betöltése, a SolRP-betű. A böngészős háttér helyi kép, nem internetről jön. |
| `vite.config.mjs` | A betűk a CSS-be ágyazva, mert a kiadás `fxmanifest.lua`-ja csak a `.html`, `.js`, `.css` és `.ttf` fájlokat szolgálja ki. |
| `src/features/notifications/` | **Értesítés:** a HUD értesítőlapkája. Egyszerre egy látszik, a többi sorban áll. Mindig felül középen jelenik meg, a `position`, a `style`, az `iconColor` és a `showDuration` mezőt nem veszi figyelembe. Új mező: `value` (például `"+$500"`). A `+` zöld, a `-` fehér, hibánál piros. |
| `src/features/menu/` | **Listamenü** (`lib.registerMenu`) és **helyi menü** (`lib.registerContext`) a `menuk.html` szerint: sötét üvegkártya, csempe-sorok, a kiválasztott sor fehér keretes. A cím utolsó szava kapja a színátmenetet. A listában a leírás a kiválasztott sor második sorában jelenik meg (gyárilag tooltip), alul billentyűsúgó van. A helyi menünél a ráhúzott sor ikonja kapja a színátmenetet, a `metadata` és az `image` kis kártyán jelenik meg a menü mellett. A folyamatsáv vonalmérő, 25% alatt piros. A `colorScheme` és az `iconColor` mezőt nem veszi figyelembe. A jelölőnégyzet új elem, mockup nélkül. A Lua felé küldött üzenetek változatlanok. |
| `src/features/dialog/`, `src/solrp/fields.ts`, `src/solrp/modal.ts` | **Megerősítő ablak** (`lib.alertDialog`) és **beviteli ablak** (`lib.inputDialog`) a `menuk.html` és az `interakciok.html` szerint: sötét üvegkártya, a cím utolsó szava színátmenetes, a fő gomb színátmenetes, a Mégse áttetsző. Új mező a megerősítőnél: `danger = true`, ekkor a megerősítő gomb piros keretes (kirúgás, eladás, törlés). A megerősítőt Enterrel is el lehet fogadni, alatta billentyűsúgó van. Minden mezőtípus (szöveg, jelszó, szám, legördülő, többes választó, csúszka, hosszú szöveg, jelölőnégyzet, szín, dátum, idő) közös SolRP-stílust kap a témában. A dátum alapformátuma `ÉÉÉÉ. HH. NN.`, a naptár magyar, az idő alapból 24 órás. A `size` mező a kártya szélességét adja. A Lua felé küldött válaszok változatlanok. |
| `src/features/progress/` | **Folyamatcsík** (`lib.progressBar`) és **folyamatkör** (`lib.progressCircle`) a `menuk.html` és az `interakciok.html` szerint. Nincs panel: fehér felirat, százalék és vékony fehér vonal, illetve gyűrű. A csík alul középen van. A kör a `position` szerint középen (a célkereszt alatt) vagy alul. A mockup „X Megszakítás” súgója nem jelenik meg, mert a Lua nem küldi el a felületnek, hogy megszakítható-e. A befejezés jelzése a Lua felé változatlan. |
| `src/features/skillcheck/` | **Ügyességi próba** (`lib.skillCheck`) az `interakciok.html` szerint: vékony gyűrű, fehér célsáv, világító pont, középen a billentyű. Több körnél vonalkák mutatják, hány kör van meg. A játéklogika (sebesség, sávméret, billentyűk) az eredeti. |
| `src/features/textui/` | **Gombfelirat** (`lib.showTextUI`) az `interakciok.html` szerint: fehér billentyűsapka és felirat panel nélkül. A szokásos `"[E] - Garázs megnyitása"` szövegből billentyű és felirat lesz. A további sorok (`\n`) halványabb, másodlagos lehetőségek. Billentyű nélkül az ikon látszik. Alapból bal oldalt középen van (gyárilag jobbra), a `position` mező működik. Az `iconColor`, a `style` és az `alignIcon` mezőt nem veszi figyelembe. |
| `src/features/menu/radial/` | **Kerek menü** (`lib.registerRadial`) az `interakciok.html` szerint: üvegkártya-cikkek, a ráhúzott cikk színátmenetes, középen a kiválasztott neve, vagy Bezárás / Vissza. Alul egérsúgó van. A lapozás, a jobb klikkes vissza és a Lua felé küldött üzenetek az eredetiek. |
| `src/features/dev/` | Magyar próbaadatok. Böngészőben a `?demo=<név>` paraméter betöltéskor elindítja őket. |

Az ox_lib mind a tíz felületi eleme (`src/App.tsx`) át van szabva. A próbapanel csak böngészőben jelenik meg.

## Két stílus: SolRP és Lebegő

A játékos választja a szerveren (`/stilus` vagy a „Hang” oldal, szn_sound); az ox_lib felülete azonnal követi (`src/solrp/design/theme/theme.ts`, a szerver repójából másolva). A Lebegő-szabályok a modulok végén vannak (`:global([data-theme="lebego"])`), a SolRP-kinézet változatlan.

- **Menük** (lista, helyi menü): nincs kártya, lágy sötét köd mögöttük; nagybetűs sorok, a kiválasztott fehér, előtte rövid izzó narancs–pink vonal, a többi halványabb. Csúszka 5px, kerek; jelölő kerek.
- **Párbeszédablak, beviteli ablak**: nincs kártya, középen sötét köd; nagy cím; a mezők csak egy vékony vonal a szöveg alatt; gombdoboz nincs: szöveg + gombjel (Enter / Esc), a fő művelet alatt narancs–pink vonal (veszélyes döntésnél piros).
- **Értesítés**: jobb fent, a HUD értesítése alatt, panel nélkül.
- **Haladásjelző, gombfelirat, ügyességi próba**: eddig is panel nélküliek; 5px kerek vonal, a stílus árnyéka.
- **Kerek menü**: nincsenek cikkelyek; a lehetőségek körben lebegnek ködön, a kiválasztott mögött kör alakú izzás.
- A kártya és a mezők kinézete CSS-változókból jön (`src/solrp/base.css`, `--solrp-modal-*`, `--solrp-field-*`), mert a Mantine inline stílust ad.
- A stílust a `resource/interface/client/solrp_style.lua` adja át a lapnak (a szn_sound `style_bridge.lua`-jának másolata; az ox_lib minden más előtt indul, ezért nem `@szn_sound/...` behúzás).
- Böngészőben: `?demo=menu&theme=lebego` (és `context`, `alert`, `input`, `notify`, `radial` …).

## Prémium UI, 1. lépés (`premium-ui` ág, 2026. 12. 22.)

A narancs–pink átmenet csak a fő gombon van („ezt nyomd meg most”), sötét felirattal. Címek, kijelölések, vonalak fehérek; hibánál a piros mellett háromszög is van; a legkisebb betű 1080p-n 19 px (Manrope), illetve 20 px (Barlow Condensed). A Lebegő az alapértelmezett stílus. Szabályok: rp-szerver `design/DESIGN.md` 10., ellenőrzés: `node design/tools/premium_check.mjs --contrast` ugyanott. Ha a fenti leírás színátmenetes címet vagy kijelölést említ, az a `lebego` ág állapota. Vissza: `git checkout lebego`.

**2026. 12. 24. óta a Lebegőben a fő gomb fehér** (rp-szerver `design/DESIGN.md` 11.2); a narancs–pink ott az ünnepé és a logóé, ebben a forkban nem jelenik meg. A SolRP-nézet nem változott.

## Új felületek, 14. szakasz (2026. 12. 25., csak Lebegő)

Szabályok: rp-szerver `design/DESIGN.md` 11.12, tervek: `docs/uj-feluletek-7/` és `design/targyak/kepernyok/45.jpg` ugyanott. A fentebb leírt régi Lebegő-kinézetből ezek helyett:

- **Kérdés** (`features/dialog/Ask.tsx`): ablak helyett nagy kérdés középen. Új mező: `picture` (egy tárgy neve; a képe a lapba épített, vagy az `ox_inventory` sajátja). `danger = true`: piros gomb, és az első fél másodpercben se billentyű, se kattintás nem dönt. Nyomva tartott Enter nem számít. Záródás közben nem válaszol, és az `alert.lua` a kései választ eldobja.
- **Kerek menü:** oldalanként nyolc szelet, a kijelölt kijjebb áll, középen egy sor arról, mi van benne: a pont `description` mezője, vagy az almenü első négy neve (`inside`, a `radial.lua` `tellInside` írja bele). Esc bezár; a `radial.lua` utána 30 képkockáig tiltja a szünet menü gombját, és Lebegőben elmosatja a játékot, amíg a menü nyitva van.
- **Értesítés** (`Stack.tsx`): egyforma lapkák, négy látszik, vagy amennyi a valódi magasságával a HUD fegyvere és sebessége fölött elfér (`UNDER`), a többi sorban áll, legfeljebb 12. A leírás legfeljebb 3 sor.
- **Folyamat** (`Line.tsx`): a csík és a kör ugyanaz a vonal lent középen; a helye: `solrp/base.css` `--solrp-low-*`. Ha a gyorssáv kint van (`LocalPlayer.state.hotbar`, a `szn_hud` állítja), fölötte indul (`lift`).
- **Ügyességi próba:** csak a rajz új. A zöld közép csak dísz, az egész fehér sáv számít.
- Próbák: `?demo=alert-key`, `alert-danger`, `notify-four`, `work` (próba és folyamat együtt).

## Fejlesztés böngészőben (Mac)

```sh
cd web
npx pnpm@9 install --frozen-lockfile
node scripts/sync-design.mjs ../../rp-szerver/design   # tokenek, betűk, helyi háttérkép
npx pnpm@9 exec vite --port 5190
```

Megnyitás: http://127.0.0.1:5190/. A jobb alsó csavarkulcs a próbapanel. Közvetlen próbák:

- `?demo=notify`: hat értesítés egymás után;
- `?demo=notify-update`: azonos `id`-jű értesítés frissítése;
- `?demo=menu`, `?demo=menu-scrolled`: listamenü;
- `?demo=context`, `?demo=context-sub`: helyi menü és almenü;
- `?demo=alert`, `?demo=alert-danger`: megerősítő ablak, sima és végleges döntés;
- `?demo=input`, `?demo=input-all`: beviteli ablak, a mockup mintája és minden mezőtípus;
- `?demo=progress`, `?demo=circle`, `?demo=circle-bottom`: folyamatcsík és folyamatkör;
- `?demo=skillcheck`: ügyességi próba három körrel (E billentyű);
- `?demo=textui`, `?demo=textui-right`: gombfelirat;
- `?demo=radial`, `?demo=radial-sub`: kerek menü, illetve almenü több oldallal.

A böngészős nézet a gyári `locales/hu.json` gombfeliratait használja. A játékban ehhez a szerver konfigjában `setr ox:locale "hu"` kell.

A háttérkép (`web/dev/preview.jpg`) csak helyben van, nem kerül a repóba és a buildbe.

## Telepítés a szerverre

A szerver repójának telepítője másolja fel (`tools/telepit.ps1`, leírás: `docs/ox_lib-telepites.md` ugyanott): ellenőrzi a gyári verziót (v3.43.2), ment, és átviszi, amit ez a fork megváltoztatott. A `web/build` készen van a repóban, a szerverre nem kell Node; változtatás után `npm run build`, és a `web/build`-et is commitold. Vissza: ugyanaz a script `-Vissza` kapcsolóval.

## Upstream frissítés átvétele

```sh
git fetch upstream --tags
git checkout premium-ui
git rebase --onto vX.Y.Z v3.43.2  premium-ui   # vX.Y.Z: az új hivatalos kiadás
```

- Ütközés csak akkor lehet, ha az új kiadás ugyanazt a felületfájlt módosította, mint mi. Ilyenkor a gyári változást kézzel átvesszük a mi változatunkba.
- Utána ellenőrizd, hogy a NUI-üzenetek alakja (`resource/interface/client/*.lua` → `src/typings/`) nem változott-e.
- Írd át ebben a README-ben az alapverziót, a szerver `CLAUDE.md`-jében az ox_lib verzióját, és telepítsd az új hivatalos zipet a fenti lépésekkel.

## Shadow-teszt 1., 20. pont: kerek menü

- **Angol menüpontok** (Vehicle, General, Citizen): a gyári qbx_radialmenu elemeit a felület magyarra fordítja a pontos angol szövegük alapján (`src/solrp/radialLabels.ts`). Csak a kijelzésre hat, a kattintás ugyanazt az indexet küldi. Amit a lista nem ismer, angolul marad. Ezt a Shadow-n kell kiegészíteni, és később saját menüpontok jönnek.
- **Elcsúszó elválasztó vonalak:** a szegmensek kerete lekerekített sarkú, és a vastagsága nagyítástól független (`stroke-linejoin: round`, `vector-effect: non-scaling-stroke`). A hegyes sarkok nagyításkor kilógtak. A Macen 1080p-n és 1440p-n nem jött elő; ha a játékban megmarad, kérek róla egy képet.
- Lebegőben a kerék mögé erősebb köd került (a középső köd, mint a nagy menüknél).
