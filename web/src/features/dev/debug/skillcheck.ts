import { debugData } from "../../../utils/debugData";
import { GameDifficulty } from "../../../typings";

// SolRP sample: three rounds, as on interakciok.html ("Fékbetét cseréje").
export const debugSkillCheck = () => {
  debugData<{ difficulty: GameDifficulty | GameDifficulty[]; inputs?: string[] }>([
    {
      action: "startSkillCheck",
      data: { difficulty: ["medium", "medium", "medium"], inputs: ["E"] },
    },
  ]);
};
