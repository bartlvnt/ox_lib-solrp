import { debugData } from "../../../utils/debugData";
import type { TextUiProps } from "../../../typings";

// SolRP samples: interakciok.html "Garázs megnyitása", plus the stock "[E] - ..." form.
export const debugTextUI = () => {
  debugData<TextUiProps>([{ action: "textUi", data: { text: "[E] - Garázs megnyitása\n[G] Autó tárolása" } }]);
};

export const debugTextUIRight = () => {
  debugData<TextUiProps>([
    { action: "textUi", data: { text: "Beszélj a szerelővel", icon: "wrench", position: "right-center" } },
  ]);
};
