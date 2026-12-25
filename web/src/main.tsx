import "./solrp/design/net/fetch"; // SolRP: has to stay the very first, see there
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./solrp/design/tokens.css";
import "./solrp/base.css";
import App from "./App";
import { bindRoot } from "./solrp/design/theme/theme";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { isEnvBrowser } from "./utils/misc";
import LocaleProvider from "./providers/LocaleProvider";
import ConfigProvider from "./providers/ConfigProvider";
import ErrorBoundary from "./providers/errorBoundary";

library.add(fas, far, fab);

// SolRP: the player's interface style (SolRP / Lebegő) and comfort options on <html>.
bindRoot();

if (isEnvBrowser()) {
  const root = document.getElementById("root");

  // SolRP: a local game-like picture (web/dev/preview.jpg, copied by scripts/sync-design.mjs),
  // never an image from the internet. Set from JS so the build never bundles it.
  // A menu, a form or a workbench opens at a place, not in the middle of the road: our own workshop, a little out of focus.
  const shop = /[?&]demo=(context|input)/.test(window.location.search);
  root!.style.background = `${shop ? 'url("/dev/muhely.jpg") center / cover no-repeat, ' : ""}url("/dev/preview.jpg") center / cover no-repeat`;
}

const root = document.getElementById("root");

createRoot(root!).render(
  <StrictMode>
    <LocaleProvider>
      <ConfigProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </ConfigProvider>
    </LocaleProvider>
  </StrictMode>,
);
