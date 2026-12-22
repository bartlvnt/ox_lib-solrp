// SolRP: ox_lib's notification redrawn as the HUD notice plate (design/DESIGN.md, mockups/hud.html).
// The NUI message is unchanged: { action: "notify", data: NotifyProps } from resource/interface/client/notify.lua.
// What differs from stock ox_lib:
// - one notification at a time, the rest wait in a short queue (DESIGN.md: "egyszerre egy látszik");
// - always top center under the compass: `position` is ignored so every script looks the same;
// - `style` and `iconColor` are ignored: color only carries meaning (type), never decoration;
// - no countdown ring (`showDuration` is ignored);
// - optional `value` (e.g. "+$500") on the right. lib.notify forwards unknown fields to the NUI
//   unchanged, so scripts can pass it. Its color follows the money, not the type: "+" is green,
//   a "-" amount is white, or red when the notification is an error.
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import type { NotificationProps } from "../../typings";
import LibIcon from "../../components/LibIcon";
import { Icon, isIconName, type IconName } from "../../solrp/Icon";
import { useStyle } from "../../solrp/useStyle";
import { Stack } from "./Stack";
import s from "./Notifications.module.css";

const DEFAULT_MS = 4000;
// A burst of notifications must not keep the plate busy for minutes.
const MAX_QUEUE = 5;

type Tone = "success" | "error" | "warning" | "info";

interface Queued extends NotificationProps {
  key: number;
  tone: Tone;
}

let nextKey = 1;

const toneOf = (type?: string): Tone => {
  if (type === "success" || type === "error" || type === "warning") return type;
  return "info";
};

const TONE_ICON: Record<Tone, IconName> = {
  info: "bell",
  success: "check",
  error: "cross",
  warning: "alert",
};

const sameId = (a: Queued, id: NotificationProps["id"]) => id !== undefined && a.id?.toString() === id.toString();

const Plate: React.FC = () => {
  const [queue, setQueue] = useState<Queued[]>([]);
  const [leaving, setLeaving] = useState(false);
  const current = queue[0];
  const currentKey = current?.key;

  useNuiEvent<NotificationProps>("notify", (data) => {
    if (!data.title && !data.description) return;

    setQueue((q) => {
      const next: Queued = { ...data, key: nextKey++, tone: toneOf(data.type) };
      // Same id: update in place (ox_lib uses ids to replace a notification that is still shown).
      const index = q.findIndex((item) => sameId(item, data.id));
      if (index !== -1) return q.map((item, i) => (i === index ? next : item));
      return q.length >= MAX_QUEUE ? q : [...q, next];
    });
  });

  useEffect(() => {
    if (currentKey === undefined) return;
    setLeaving(false);
    const timer = window.setTimeout(() => setLeaving(true), current.duration || DEFAULT_MS);
    return () => window.clearTimeout(timer);
    // The timer restarts only when another notification takes the plate.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentKey]);

  if (!current) return null;

  const toneClass = current.tone === "info" ? "" : s[current.tone];
  const valueClass = current.value?.startsWith("+") && current.value.includes("$") ? s.cash : current.tone === "error" ? s.error : "";

  return (
    <div className={s.stage}>
      <div
        key={current.key}
        className={`game-plate ${s.plate} ${leaving ? s.leaving : ""}`}
        role="status"
        onAnimationEnd={() => {
          // Fires for the enter animation too; only the exit one advances the queue.
          if (leaving) setQueue((q) => q.slice(1));
        }}
      >
        <span className={`${s.icon} ${toneClass}`}>
          {current.icon === undefined || isIconName(current.icon) ? (
            <Icon name={isIconName(current.icon) ? current.icon : TONE_ICON[current.tone]} />
          ) : (
            // Other scripts pass Font Awesome names: keep them working, in the text color.
            <LibIcon icon={current.icon} fixedWidth animation={current.iconAnimation} />
          )}
        </span>
        <span className={s.text}>
          {current.title && <span className={s.title}>{current.title}</span>}
          {current.description && <ReactMarkdown className={s.message}>{current.description}</ReactMarkdown>}
        </span>
        {current.value && <span className={`num ${s.value} ${valueClass}`}>{current.value}</span>}
      </div>
    </div>
  );
};

/** Two looks of the same messages: the plate under the compass, or the stack of the Játékmenü. */
const Notifications: React.FC = () => (useStyle() === "lebego" ? <Stack /> : <Plate />);

export default Notifications;
