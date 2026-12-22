import { useRef, useState } from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import Indicator from "./indicator";
import { fetchNui } from "../../utils/fetchNui";
import { useStyle } from "../../solrp/useStyle";
import { play } from "../../solrp/sounds";
import s from "./skillcheck.module.css";
import type { GameDifficulty, SkillCheckProps } from "../../typings";

export const circleCircumference = 2 * 50 * Math.PI;

const getRandomAngle = (min: number, max: number) => Math.floor(Math.random() * (max - min)) + min;

const difficultyOffsets = {
  easy: 50,
  medium: 40,
  hard: 25,
};

// SolRP: the ring is drawn in a 140 x 140 box (skillcheck.module.css); angles are ox_lib's
// (degrees, 0 = 3 o'clock, the zone runs from `angle` to `angle + difficultyOffset`).
const R = 52;
const CIRCUMFERENCE = 2 * Math.PI * R;

const SkillCheck: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const lebego = useStyle() === "lebego";
  const dataRef = useRef<{ difficulty: GameDifficulty | GameDifficulty[]; inputs?: string[] } | null>(null);
  const dataIndexRef = useRef<number>(0);
  const [skillCheck, setSkillCheck] = useState<SkillCheckProps>({
    angle: 0,
    difficultyOffset: 50,
    difficulty: "easy",
    key: "e",
  });
  const zoneLength = (Math.PI * R * skillCheck.difficultyOffset) / 180;
  const rounds = Array.isArray(dataRef.current?.difficulty) ? dataRef.current!.difficulty.length : 1;

  useNuiEvent("startSkillCheck", (data: { difficulty: GameDifficulty | GameDifficulty[]; inputs?: string[] }) => {
    dataRef.current = data;
    dataIndexRef.current = 0;
    const gameData = Array.isArray(data.difficulty) ? data.difficulty[0] : data.difficulty;
    const offset = typeof gameData === "object" ? gameData.areaSize : difficultyOffsets[gameData];
    const randomKey = data.inputs ? data.inputs[Math.floor(Math.random() * data.inputs.length)] : "e";
    setSkillCheck({
      angle: -90 + getRandomAngle(120, 360 - offset),
      difficultyOffset: offset,
      difficulty: gameData,
      keys: data.inputs?.map((input) => input.toLowerCase()),
      key: randomKey.toLowerCase(),
    });

    setVisible(true);
  });

  useNuiEvent("skillCheckCancel", () => {
    setVisible(false);
    fetchNui("skillCheckOver", false);
  });

  const handleComplete = (success: boolean) => {
    if (!dataRef.current) return;
    if (success) play("ui_select");
    if (!success || !Array.isArray(dataRef.current.difficulty)) {
      setVisible(false);
      return fetchNui("skillCheckOver", success);
    }

    if (dataIndexRef.current >= dataRef.current.difficulty.length - 1) {
      setVisible(false);
      return fetchNui("skillCheckOver", success);
    }

    dataIndexRef.current++;
    const data = dataRef.current.difficulty[dataIndexRef.current];
    const key = dataRef.current.inputs
      ? dataRef.current.inputs[Math.floor(Math.random() * dataRef.current.inputs.length)]
      : "e";
    const offset = typeof data === "object" ? data.areaSize : difficultyOffsets[data];
    setSkillCheck((prev) => ({
      ...prev,
      angle: -90 + getRandomAngle(120, 360 - offset),
      difficultyOffset: offset,
      difficulty: data,
      key: key.toLowerCase(),
    }));
  };

  return (
    <>
      {visible && (
        <div className={s.wrap}>
          <div className={s.ring}>
            <svg viewBox="0 0 140 140">
              <circle className={s.track} cx={70} cy={70} r={R} />
              {[s.zone].map((cls) => (
                <circle
                  key={cls}
                  className={cls}
                  cx={70}
                  cy={70}
                  r={R}
                  strokeDasharray={`${zoneLength} ${CIRCUMFERENCE}`}
                  transform={`rotate(${skillCheck.angle}, 70, 70)`}
                />
              ))}
              <Indicator
                angle={skillCheck.angle}
                offset={skillCheck.difficultyOffset}
                multiplier={
                  skillCheck.difficulty === "easy"
                    ? 1
                    : skillCheck.difficulty === "medium"
                      ? 1.5
                      : skillCheck.difficulty === "hard"
                        ? 1.75
                        : skillCheck.difficulty.speedMultiplier
                }
                handleComplete={handleComplete}
                className={s.needle}
                skillCheck={skillCheck}
              />
            </svg>
            <span className={`key ${s.key}`}>{skillCheck.key.toUpperCase()}</span>
          </div>
          {rounds > 1 && (
            <div className={s.dots}>
              {Array.from({ length: rounds }, (_, i) => (
                <i key={i} className={`${s.dot} ${i < dataIndexRef.current ? s.done : ""}`} />
              ))}
            </div>
          )}
          <div className={`${s.hint} game-plate`}>{lebego ? "Nyomd meg, amikor a pont a színes sávba ér" : "Nyomd meg, amikor a jel a fehér sávba ér"}</div>
        </div>
      )}
    </>
  );
};

export default SkillCheck;
