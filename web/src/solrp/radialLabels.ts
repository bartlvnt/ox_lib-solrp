// Hungarian names for the stock qbx_radialmenu choices (SolRP, Shadow test 1, point 20: the
// round menu showed Vehicle, General, Citizen). qbx_radialmenu is not ours and may have no
// Hungarian locale, so the page translates its labels by their exact English text. Display only:
// the click still sends the same index. Labels not listed are shown as they came; our own
// menu items come in Hungarian anyway.
const HU: Record<string, string> = {
  vehicle: 'Jármű', general: 'Általános', citizen: 'Polgár', job: 'Munka', interactions: 'Interakciók',
  'give contact details': 'Elérhetőség átadása', 'get in vehicle': 'Beültetés', 'put in vehicle': 'Beültetés',
  'take out of vehicle': 'Kiszedés', 'take out vehicle': 'Kiszedés', rob: 'Kirabolás', escort: 'Kísérés',
  kidnap: 'Elrablás', 'take hostage': 'Túszejtés', clothing: 'Ruházat', hat: 'Kalap', glasses: 'Szemüveg',
  ear: 'Fülbevaló', mask: 'Maszk', top: 'Felső', shirt: 'Felső', pants: 'Nadrág', shoes: 'Cipő', bag: 'Táska',
  gloves: 'Kesztyű', necklace: 'Nyaklánc', watch: 'Óra', bracelet: 'Karkötő', vest: 'Mellény', hair: 'Haj',
  reset: 'Visszaállítás', 'vehicle doors': 'Ajtók', doors: 'Ajtók', 'driver door': 'Vezetőoldali ajtó',
  'passenger door': 'Utasoldali ajtó', 'left rear door': 'Bal hátsó ajtó', 'right rear door': 'Jobb hátsó ajtó',
  hood: 'Motorháztető', trunk: 'Csomagtartó', extras: 'Extrák', seats: 'Ülések', seat: 'Ülés',
  'driver seat': 'Vezetőülés', 'passenger seat': 'Utasülés', 'flip vehicle': 'Visszafordítás',
  'toggle engine': 'Motor be/ki', walkstyles: 'Járásstílus', 'walk styles': 'Járásstílus', emotes: 'Animációk',
  duty: 'Szolgálat', 'toggle duty': 'Szolgálat be/ki', 'emergency button': 'Vészjelzés',
  'check health status': 'Állapot', revive: 'Újraélesztés', heal: 'Gyógyítás', cuff: 'Bilincs', search: 'Átkutatás',
  jail: 'Börtön', objects: 'Tárgyak', 'spike strip': 'Szöges szalag', cone: 'Bója', barrier: 'Kordon', tent: 'Sátor',
  light: 'Lámpa', 'remove object': 'Tárgy eltávolítása', impound: 'Lefoglalás', tow: 'Vontatás', close: 'Bezárás',
  back: 'Vissza', more: 'Több',
};

// Font Awesome names the stock wheel and other scripts use -> our line drawing of the same thing (Icon.tsx); the rest stays Font Awesome.
const DRAWN: Record<string, string> = {
  car: "auto", "car-side": "auto", wrench: "spanner", invoice: "bill", key: "key", "walkie-talkie": "handset", radio: "handset", "id-card": "id", "address-card": "id", "person-running": "run", "person-walking": "run",
  user: "person", users: "people", "user-group": "people", gear: "gear", cog: "gear", "magnifying-glass": "search", "screwdriver-wrench": "spanner", "box-open": "box",
  "file-invoice": "bill", "file-invoice-dollar": "bill", receipt: "bill", "truck-medical": "heart", "kit-medical": "heart", comment: "message",
};
export const radialIcon = <T,>(icon: T): T | string => (typeof icon === "string" && DRAWN[icon.replace(/^fa-/, "")]) || icon;

export const radialLabel = (label: string | undefined) => (label ? HU[label.trim().toLowerCase()] ?? label : '');
