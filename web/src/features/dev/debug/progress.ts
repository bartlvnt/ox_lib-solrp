import { debugData } from "../../../utils/debugData";
import { CircleProgressbarProps, ProgressbarProps } from "../../../typings";

// SolRP samples: menuk.html "Motor javítása", interakciok.html "Kerék szerelése".
export const debugProgressbar = () => {
  debugData<ProgressbarProps>([{ action: "progress", data: { label: "Motort javítasz", duration: 18500, cancel: "X" } }]);
};

export const debugCircleProgressbar = () => {
  debugData<CircleProgressbarProps>([{ action: "circleProgress", data: { duration: 8000, label: "Kerék szerelése" } }]);
};

export const debugCircleProgressbarBottom = () => {
  debugData<CircleProgressbarProps>([
    { action: "circleProgress", data: { duration: 8000, label: "Zár feltörése", position: "bottom" } },
  ]);
};
