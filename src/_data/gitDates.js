import { execSync } from "node:child_process";

// Data ostatniej zmiany index.html z historii git (lastmod strony głównej w sitemap.xml).
// Gdy historia jest niedostępna, używana jest data builda.
export default function () {
  let home = null;
  try {
    const out = execSync("git log -1 --format=%cI -- index.html", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    if (out) home = new Date(out);
  } catch (e) {}
  return { home: home || new Date() };
}
