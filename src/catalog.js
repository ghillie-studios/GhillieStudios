// Add published products here. See README.md for the required guide structure.
import { ListChecks, Sheet, Type, ImageDown, Footprints, SlidersHorizontal } from "lucide-react";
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
  {
    id: "GameDataSheet",
    name: "Game Data Sheet",
    category: "Editor tools",
    Icon: Sheet,
    summary:
      "Edit items, Blueprints and Data Tables in one spreadsheet. Type, paste and fill down as in Excel, and see every bulk change before it happens.",
    engine: "5.0–5.9",
    features: [
      "Opens Data Assets, Data Tables and Blueprints, with one row for each.",
      "Copy and paste to and from Excel or Google Sheets, or export a file and import the changes.",
      "Raise prices by 10%, round, or find and replace, with a look at the results first.",
      "Filter, sort and choose your columns, then save the sheet for next time.",
      "Values that don't fit are refused, with the reason.",
      "Undo, and a list of everything that isn't saved yet.",
    ],
    screenshots: [
      {
        src: docs + "GameDataSheet/change-selected.gif",
        alt: "Every price in a weapons table is selected and raised by 10 percent, after a look at the results",
      },
    ],
  },
  {
    id: "TextureShrinker",
    name: "Texture Shrinker",
    category: "Editor tools",
    Icon: ImageDown,
    summary:
      "Make hundreds of textures smaller at once. Compare each one before and after first, and bring back any original later.",
    engine: "5.0–5.9",
    features: [
      "Shows every texture before and after, made by Unreal the way your game will show it.",
      "Makes textures smaller in the game only, or in your project's files too.",
      "Keeps every original and brings it back exactly as it was.",
      "Lets you choose a size for each kind of texture, or for a single one.",
      "Shows how much memory you save before you change anything.",
      "One Ctrl+Z undoes the whole batch.",
    ],
    screenshots: [
      {
        src: docs + "TextureShrinker/hero.gif",
        alt: "A poster is compared before and after, and a folder of textures is made smaller with one click",
      },
    ],
  },
  {
    id: "BatchAnimEvents",
    name: "Batch Anim Events",
    category: "Animation",
    Icon: Footprints,
    summary:
      "Add footsteps, sounds and other events to a whole animation pack at once. See every change on a timeline before it's made.",
    engine: "5.0–5.9",
    features: [
      "Finds the moment each foot lands and adds your sound or effect there.",
      "Adds, copies, changes, replaces and removes any kind of notify in many animations at once.",
      "Copies events between folders by name, for retargeted or updated packs.",
      "Shows every change on a timeline first. Click a mark to leave it out.",
      "One Ctrl+Z undoes the whole batch.",
      "Makes normal Unreal events, so your game doesn't need the plugin.",
    ],
    screenshots: [
      {
        src: docs + "BatchAnimEvents/hero.gif",
        alt: "Footsteps are found in a folder of animations and added with one click",
      },
    ],
  },
  {
    id: "DropInSettings",
    name: "Drop-In Settings Menu",
    category: "UI",
    Icon: SlidersHorizontal,
    summary:
      "A finished settings menu for your players. It finds your game's controls and sounds by itself, and opens with one node.",
    engine: "5.0–5.9",
    features: [
      "Pages for display, graphics, sound, controls and accessibility.",
      "Finds the keys and sound classes of your game by itself.",
      "Players can change the keys and controller buttons of your game.",
      "Live preview in the editor, with a list of what still needs work.",
      "Six looks to start from, and settings of your own without code.",
      "Remembers what the player picked, with nothing to connect.",
    ],
    screenshots: [
      {
        src: docs + "DropInSettings/hero.gif",
        alt: "The menu is opened in a small game, and brightness, graphics, a key and the colors are changed",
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
