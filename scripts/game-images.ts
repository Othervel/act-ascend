// Renders public/og/*.png, the link previews for the games, from the same pencil the pages use.
// Run after changing a pose, a type or its line: bun scripts/game-images.ts
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { TYPES, TYPE_CODES } from "../src/content/act-types";
import { BODIES, pencil, type Pose } from "../src/lib/pencil";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- playwright is not a dependency, so it has no types here
const { chromium } = createRequire(import.meta.url)("playwright") as { chromium: { launch: () => Promise<any> } };
const root = join(import.meta.dir, ".."), out = join(root, "public/og"), SKY = "#bfe3ff";
mkdirSync(out, { recursive: true });

const art = (pose: Pose, style: string, body?: string) => `<img src="${pencil(pose, body)}" style="position:absolute;${style}">`;
const card = (bg: string, big: string, small: string, pictures: string, size = 104) => `<div class="og" style="background:${bg}">${pictures}<div class="text"><h1 style="font-size:${size}px">${big}</h1><p>${small}</p></div><b>myactascend.com</b></div>`;
const ledge = `<svg viewBox="0 0 560 74" style="position:absolute;right:0;top:0;width:560px"><path d="M0 0h560v36l-40 18-34-12-40 22-44-18-36 16-38-24-36 12-34-6-44 22-40-14-38 16-46-22-32 10-18-20z" fill="#4a4a43" stroke="#141414" stroke-width="6" stroke-linejoin="round"/><path d="M0 0h560v13H0z" fill="#6fdb9a"/></svg>`;
const friends = ledge + [0, 1, 2].map((k) => art("hold", `left:${860 + [0, 9, 0][k]!}px;top:${32 + k * 182}px;width:192px;transform:rotate(${[-3, 3, -2][k]}deg)`, BODIES[k])).join("");
const row = (poses: Pose[], width: number, bottom: number) => poses.map((p, k) => art(p, `left:${40 + (k * 1120) / poses.length}px;bottom:${bottom}px;width:${width}px`)).join("");

const cards: Record<string, string> = {
  climb: card(SKY, "Pull me up?", "Get this ACT question right and I'm back up. Get it wrong and you slip too.", friends, 128),
  type: card("#eaf27a", "10 types of ACT takers.<br>Which one are you?", "", row(["ZOOM", "SKIM", "CCCC", "VIBE", "OOPS", "HMMM", "TICK"], 178, 60), 74),
  "set-a-trap": card(TYPES.OOPS.color, "Somebody set a trap for you.", "One ACT question. One answer was typed in just to get you.", art("OOPS", "right:20px;top:60px;width:440px"), 100),
  unofficial: card("#eaf27a", "The Unofficial ACT", "36 confessions. No math. What's your score?", art("CCCC", "right:20px;top:60px;width:440px"), 112),
  play: card(SKY, "ACT games to play with a friend", "", row(["up", "HMMM", "OOPS", "CCCC", "VIBE"], 240, 44), 72),
  ...Object.fromEntries(TYPE_CODES.map((c) => [`type-${c.toLowerCase()}`, card(TYPES[c].color, c, `<strong>${TYPES[c].name}.</strong> ${TYPES[c].line}`, art(c, "right:20px;top:52px;width:440px"), c === "HMMM" ? 156 : c === "ZOOM" ? 172 : 190)])),
};

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url("file://${root}/node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
.og { position: relative; width: 1200px; height: 630px; overflow: hidden; color: #141414; font-family: Archivo, sans-serif; }
.text { position: absolute; left: 64px; top: 60px; width: 690px; }
.og:has(br) .text, #play .text { width: 1080px; }
h1 { font-weight: 800; font-stretch: 125%; line-height: .98; letter-spacing: -.02em; }
p { margin-top: 26px; font-size: 40px; line-height: 1.2; font-weight: 500; }
b { position: absolute; left: 64px; bottom: 44px; background: #141414; color: #fff; border-radius: 99px; padding: 14px 28px; font-size: 28px; font-weight: 700; }
#type b, #play b { bottom: auto; top: 238px; }
</style>${Object.entries(cards).map(([id, c]) => `<div id="${id}">${c}</div>`).join("")}`;
const page = join(out, "page.html");
await Bun.write(page, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(`file://${page}`);
await p.evaluate(() => document.fonts.ready);
for (const id of Object.keys(cards)) await p.locator(`[id="${id}"] .og`).screenshot({ path: join(out, `${id}.png`) });
await b.close();
await Bun.file(page).delete();
console.log(`wrote ${Object.keys(cards).length} pictures to public/og`);
