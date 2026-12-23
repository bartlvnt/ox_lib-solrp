// Copies the SolRP design system (tokens.css = fixed base, brands/ = brand layer, fonts) into this fork.
// The source of truth is design/ in the SolRP server repo; the copy is committed so the
// fork builds on its own. Run it after a token or font change:
//   node scripts/sync-design.mjs [path/to/rp-szerver/design]
// Without an argument it looks for the server repo next to this one (../../rp-szerver/design).
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(process.argv[2] ?? path.join(web, "../../rp-szerver/design"));
const target = path.join(web, "src/solrp/design");

if (!existsSync(path.join(source, "tokens.css"))) {
  console.error(`No tokens.css in ${source}. Pass the design folder as the first argument.`);
  process.exit(1);
}

const fonts = [
  "Manrope-VF.woff2",
  "BarlowCondensed-SemiBold.woff2",
  "BarlowCondensed-Bold.woff2",
  "BarlowCondensed-ExtraBold.woff2",
  // OFL: the license text travels with every copy of the fonts.
  "OFL-Manrope.txt",
  "OFL-Barlow.txt",
];

mkdirSync(path.join(target, "fonts"), { recursive: true });
copyFileSync(path.join(source, "tokens.css"), path.join(target, "tokens.css"));
// The brand layer: only the brand files tokens.css imports (brands/solrp.css, the default brand).
// Device brands (the phone's lumio.css, ironleaf.css) are not needed here.
mkdirSync(path.join(target, "brands"), { recursive: true });
const imported = [...readFileSync(path.join(source, "tokens.css"), "utf8").matchAll(/@import\s+url\("brands\/([\w-]+\.css)"\)/g)].map((m) => m[1]);
for (const brand of imported) {
  copyFileSync(path.join(source, "brands", brand), path.join(target, "brands", brand));
}
// The player's interface style (SolRP / Lebegő): design/theme/theme.ts.
mkdirSync(path.join(target, "theme"), { recursive: true });
copyFileSync(path.join(source, "theme/theme.ts"), path.join(target, "theme/theme.ts"));
// The real fetch for the sound and theme modules, taken before fetchNui.ts empties window.fetch.
mkdirSync(path.join(target, "net"), { recursive: true });
copyFileSync(path.join(source, "net/fetch.ts"), path.join(target, "net/fetch.ts"));
for (const font of fonts) copyFileSync(path.join(source, "fonts", font), path.join(target, "fonts", font));
// The fonts are inlined into the built CSS; the licenses go next to the build's own fonts.
for (const license of ["OFL-Manrope.txt", "OFL-Barlow.txt"]) {
  copyFileSync(path.join(source, "fonts", license), path.join(web, "public/fonts", license));
}

// Browser preview background: local only, never committed (see .gitignore).
const preview = path.join(source, "mockups/img/street.jpg");
if (existsSync(preview)) {
  mkdirSync(path.join(web, "dev"), { recursive: true });
  copyFileSync(preview, path.join(web, "dev/preview.jpg"));
}

console.log(`Design synced from ${source}`);
