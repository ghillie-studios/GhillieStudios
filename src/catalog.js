// Add published products here. See README.md for the required guide structure.
import { ListChecks, Type } from "lucide-react";
const docs = import.meta.env.BASE_URL + "docs/";
export const plugins = [
  {
    id: "KeepPlayChanges",
    name: "Keep Play Changes",
    category: "Editor tools",
    Icon: ListChecks,
    summary:
      "Keep the changes you make while playing. Press Stop, tick the ones you want, and they're saved to your level or Blueprints.",
    engine: "5.0–5.9",
    // Set fab to the listing URL when it is published. Without it the site says "Coming soon".
    features: [
      "Lists everything you changed by hand during play, with before and after.",
      "Keeps settings, positions, and actors and components you add or delete.",
      "Works on characters that only exist while playing, by saving to their Blueprint.",
      "Saves to one actor in the level, or to its Blueprint for every copy.",
      "Undo everything you kept with one Ctrl+Z.",
    ],
    screenshots: [
      {
        src: docs + "KeepPlayChanges/keep-a-change.gif",
        alt: "A character's jump height is raised during play, then kept after pressing Stop",
      },
    ],
  },
  {
    id: "LivelyText",
    name: "Lively Text",
    category: "UI",
    Icon: Type,
    summary:
      "Animated text for dialogue and menus. Make words wave, shake or shine with simple tags, and type them out letter by letter.",
    engine: "5.0–5.9",
    features: [
      "21 effects: 12 that keep moving and 9 that play as letters appear.",
      "A typewriter with pauses, speeds, waits, events and a typing sound.",
      "One function runs a whole conversation from your Next button.",
      "Menu text that moves only when the player points at it.",
      "Make your own tags, and your own effects in Blueprint or C++.",
      "Reduce Motion, for players who feel sick from moving text.",
    ],
    screenshots: [
      {
        src: docs + "LivelyText/hero.gif",
        alt: "A line of dialogue types itself out, with words that shake, wave and shine in rainbow colors",
      },
    ],
  },
];
const sources = import.meta.glob("./guides/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const guides = Object.entries(sources).map(([path, body]) => {
  const file = path.slice("./guides/".length, -3);
  const [id, kind] = file.split("/").pop().split("---");
  const plugin = plugins.find((p) => p.id === id);
  const title = plugin
    ? plugin.name + " · " + (kind === "Docs" ? "Guide" : kind)
    : id === "FAQ"
      ? id
      : "Installation";
  const slug = file.includes("/") ? file.replace("/", "---") : "Docs---" + file;

  const sections = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const versions =
    kind === "Changelog"
      ? sections.map((t) => t.match(/^\[([\d.]+)\]/)?.[1]).filter(Boolean)
      : [];
  return {
    slug,
    body,
    plugin,
    kind,
    title,
    sections,
    versions,
    url: "/docs/md/" + slug,
  };
});
export const guideFor = (p, kind = "Docs") =>
  guides.find((g) => g.plugin === p && g.kind === kind);

export function matchesSearch(item, query) {
  const range = item.engine?.match(/^5\.(\d+)–5\.(\d+)$/);
  const versions = [];
  if (range)
    for (let i = Number(range[1]); i <= Number(range[2]); i++)
      versions.push("5." + i);
  const text = [
    item.name,
    item.title,
    item.summary,
    item.category,
    item.engine,
    ...versions,
    item.body?.replace(/<[^>]+>/g, ""),
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .replace(/\b(?:ue|unreal engine)\s*(?=5\.)/g, "")
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word));
}
