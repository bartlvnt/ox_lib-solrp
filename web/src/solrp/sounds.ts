// The sounds of this page (rp-szerver design/DESIGN.md 11.6): only in the Játékmenü look, the other one stays silent.
import { sound, type SoundName } from "./design/sound/sound";
import { ui } from "./design/theme/theme";
import ui_select from "./design/sound/sounds/ui_select.wav";
import ui_click from "./design/sound/sounds/ui_click.wav";
import ui_open from "./design/sound/sounds/ui_open.wav";
import ui_close from "./design/sound/sounds/ui_close.wav";

sound.use({ ui_select, ui_click, ui_open, ui_close });

export const play = (name: SoundName) => {
  if (ui.get().style === "lebego") sound.play(name);
};
