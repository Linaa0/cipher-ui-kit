// Copies the kit into an app, or updates the copy already there.
// Usage, from the kit folder: node scripts/sync.mjs ../cipher-land
//
// The app must use the "@/*" -> "./*" import alias and have no src/ folder.
// Folders copied here belong to the kit: every run replaces them, so never edit them inside an app.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

if (!process.argv[2]) stop("Give the app folder: node scripts/sync.mjs ../my-app");
const APP = resolve(process.argv[2]);
if (APP === KIT) stop("That is the kit itself. Give the folder of the app.");
if (!existsSync(join(APP, "package.json"))) stop(`No package.json in ${APP}. Create the app first.`);
if (existsSync(join(APP, "src"))) stop("This app has a src/ folder. The kit expects app/ and components/ at the top level.");

const FOLDERS = [
  ...["ui", "cipher", "seal", "motion", "brand", "icon", "surface", "blocks"].map((name) => `components/${name}`),
  "tokens",
  "public/brand",
];
const MARKER = join(APP, "cipher-kit.json");
if (!existsSync(MARKER)) {
  const taken = [...FOLDERS, "app/cipher.css"].filter((path) => existsSync(join(APP, path)));
  if (taken.length) stop(`Nothing copied. The app already has its own: ${taken.join(", ")}. Move or rename these first.`);
}

for (const folder of FOLDERS) {
  rmSync(join(APP, folder), { recursive: true, force: true });
  cpSync(join(KIT, folder), join(APP, folder), { recursive: true });
}
// The sample landing page uses the showcase's demo data, so it stays in the kit.
for (const file of readdirSync(join(APP, "components/blocks"))) {
  if (file.startsWith("Landing")) rmSync(join(APP, "components/blocks", file));
}
mkdirSync(join(APP, "app"), { recursive: true });
cpSync(join(KIT, "app/globals.css"), join(APP, "app/cipher.css"));

const kit = readJson(join(KIT, "package.json"));
const app = readJson(join(APP, "package.json"));
const all = { ...app.devDependencies, ...app.dependencies };
const added = Object.entries(kit.dependencies).filter(([name]) => !all[name]);
if (added.length) {
  app.dependencies = Object.fromEntries(Object.entries({ ...app.dependencies, ...Object.fromEntries(added) }).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(join(APP, "package.json"), `${JSON.stringify(app, null, 2)}\n`);
}

let commit = "unknown";
try {
  commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: KIT, encoding: "utf8" }).trim();
} catch {
  // A downloaded zip has no git history.
}
writeFileSync(MARKER, `${JSON.stringify({ version: kit.version, commit }, null, 2)}\n`);

console.log(`Cipher UI Kit ${kit.version} (${commit}) copied to ${APP}`);
console.log(added.length ? `Added ${added.length} packages to package.json. Run npm install in the app.` : "No new packages needed.");
