import { ActionIcon, Button, Divider, Drawer, Stack, Tooltip } from "@mantine/core";
import { debugAlert, debugAlertDanger, debugAlertKey } from "./debug/alert";
import { debugContext, debugContextEmpty, debugContextLong, debugContextPlan, debugContextSub } from "./debug/context";
import { debugInput, debugInputAll, debugInputEmpty, debugInputOne, debugInputPlan } from "./debug/input";
import { debugMenu, debugMenuScrolled } from "./debug/menu";
import { debugCustomNotification, debugNotificationFour, debugNotificationLong, debugNotificationUpdate, debugThings } from "./debug/notification";
import { debugCircleProgressbar, debugCircleProgressbarBottom, debugProgressbar } from "./debug/progress";
import { debugTextUI, debugTextUIRight } from "./debug/textui";
import { debugSkillCheck } from "./debug/skillcheck";
import { useEffect, useState } from "react";
import { debugRadial, debugRadialSub } from "./debug/radial";
import LibIcon from "../../components/LibIcon";

// SolRP: ?demo=<name> in the browser preview fires that element's sample data on load.
const demos: Record<string, () => void> = {
  notify: debugCustomNotification,
  things: () => debugThings(),
  "things-many": () => debugThings(true),
  "notify-four": debugNotificationFour,
  "notify-long": debugNotificationLong,
  "notify-update": debugNotificationUpdate,
  menu: debugMenu,
  "menu-scrolled": debugMenuScrolled,
  context: debugContext,
  "context-sub": debugContextSub,
  "context-plan": debugContextPlan,
  "context-long": debugContextLong,
  "context-empty": debugContextEmpty,
  alert: debugAlert,
  "alert-danger": debugAlertDanger,
  "alert-key": debugAlertKey,
  input: debugInput,
  "input-all": debugInputAll,
  "input-plan": debugInputPlan,
  "input-empty": debugInputEmpty,
  "input-one": debugInputOne,
  progress: debugProgressbar,
  circle: debugCircleProgressbar,
  "circle-bottom": debugCircleProgressbarBottom,
  skillcheck: debugSkillCheck,
  work: () => {
    debugProgressbar();
    debugSkillCheck();
  },
  textui: debugTextUI,
  "textui-right": debugTextUIRight,
  radial: debugRadial,
  "radial-sub": debugRadialSub,
};

// StrictMode runs effects twice in development: the demo must fire only once per page load.
let demoFired = false;

const Dev: React.FC = () => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).get("demo");
    if (demoFired || !demo || !demos[demo]) return;
    demoFired = true;
    demos[demo]();
  }, []);

  return (
    <>
      <Tooltip label="Próbapanel" position="bottom">
        <ActionIcon
          onClick={() => setOpened(true)}
          radius="xl"
          variant="filled"
          color="orange"
          sx={{ position: "absolute", bottom: 0, right: 0, width: 50, height: 50 }}
          size="xl"
          mr={50}
          mb={50}
        >
          <LibIcon icon="wrench" fontSize={24} />
        </ActionIcon>
      </Tooltip>

      <Drawer position="left" onClose={() => setOpened(false)} opened={opened} title="Próbapanel" padding="xl">
        <Stack>
          <Divider />
          <Button fullWidth onClick={() => debugInput()}>
            Beviteli ablak
          </Button>
          <Button fullWidth onClick={() => debugInputAll()}>
            Beviteli ablak: minden mezőtípus
          </Button>
          <Button fullWidth onClick={() => debugAlert()}>
            Megerősítő ablak
          </Button>
          <Button fullWidth onClick={() => debugAlertDanger()}>
            Megerősítő ablak: végleges döntés
          </Button>
          <Divider />
          <Button fullWidth onClick={() => debugContext()}>
            Helyi menü (context)
          </Button>
          <Button fullWidth onClick={() => debugContextSub()}>
            Helyi menü: almenü
          </Button>
          <Button fullWidth onClick={() => debugMenu()}>
            Listamenü
          </Button>
          <Button fullWidth onClick={() => debugRadial()}>
            Kerek menü
          </Button>
          <Button fullWidth onClick={() => debugRadialSub()}>
            Kerek menü: almenü, több oldal
          </Button>
          <Divider />
          <Button fullWidth onClick={() => debugCustomNotification()}>
            Értesítések (sorban)
          </Button>
          <Button fullWidth onClick={() => debugNotificationUpdate()}>
            Értesítés frissítése (azonos id)
          </Button>
          <Divider />
          <Button fullWidth onClick={() => debugProgressbar()}>
            Folyamatcsík
          </Button>
          <Button fullWidth onClick={() => debugCircleProgressbar()}>
            Folyamatkör
          </Button>
          <Button fullWidth onClick={() => debugCircleProgressbarBottom()}>
            Folyamatkör: alul
          </Button>
          <Divider />
          <Button fullWidth onClick={() => debugTextUI()}>
            Gombfelirat
          </Button>
          <Button fullWidth onClick={() => debugTextUIRight()}>
            Gombfelirat: jobb oldalt, ikonnal
          </Button>
          <Divider />
          <Button fullWidth onClick={() => debugSkillCheck()}>
            Ügyességi próba
          </Button>
        </Stack>
      </Drawer>
    </>
  );
};

export default Dev;
