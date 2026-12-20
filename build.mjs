// Exécuter depuis la racine du dépôt avec Node.js 20 ou plus récent.
import { copyFileSync, mkdirSync, realpathSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";

globalThis.window = {};
await import("./assets/scripts/content.js");
const { navigation, profile, documents } = window.SITE_CONTENT;
const files = [
  "404.html", "robots.txt", "site.webmanifest", "_headers", "_redirects",
  "assets/images/favicon.svg", "assets/styles/main.css",
  ...["app", "content", "controls", "heat", "theme"].map(name => "assets/scripts/" + name + ".js")
];

for (const { href } of navigation) {
  if (!/^[a-z0-9-]+\.html$/.test(href)) throw new Error("Page invalide " + href);
  files.push(href);
}
for (const file of [profile.cvFile, ...documents.map(item => item.file)]) {
  if (file === null) continue;
  if (!/^assets\/documents\/[a-zA-Z0-9_-]+\.pdf$/.test(file)) {
    throw new Error("Chemin de PDF invalide " + file);
  }
  files.push(file);
}

// Reconstruire dist pour retirer aussi les anciens PDF dont le lien a été désactivé.
for (const file of files) {
  if (realpathSync(file) !== resolve(file)) throw new Error("Lien symbolique refusé " + file);
}
rmSync("dist", { recursive: true, force: true });
for (const file of files) {
  mkdirSync(dirname("dist/" + file), { recursive: true });
  copyFileSync(file, "dist/" + file);
}
console.log(files.length + " fichiers préparés dans dist/");
