import type { ActType } from "@/content/act-types";

export type Pose = ActType | "stand" | "hold" | "up";
export const YELLOW = "#ffc93c";
/** Body colors for the friends on The Climb, so each one looks like somebody else. */
export const BODIES = [YELLOW, "#7cc4ff", "#ff9ec4", "#6fdb9a", "#b79cff", "#ffa25c"];

const INK = "#141414";
const L = `fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
const S = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const eye = (x: number, dx = 0, dy = 0, r = 9) => `<circle cx="${x}" cy="92" r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="${x + dx}" cy="${92 + dy}" r="4" fill="${INK}"/>`;
const eyes = (dx = 0, dy = 0) => eye(87, dx, dy) + eye(113, dx, dy);
const shut = (x: number, up = false) => `<path d="M${x - 8} ${up ? 95 : 90}q8 ${up ? -9 : 9} 16 0" ${L}/>`;
const lids = eyes(2, 3) + [87, 113].map((x) => `<path d="M${x - 9} 92a9 9 0 0 1 18 0z" fill="${YELLOW}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join("");
const mouth = (d: string) => `<path d="${d}" ${L}/>`;
const SMILE = mouth("M89 113q11 10 22 0"), SMIRK = mouth("M91 116q12 4 18-6"), WOBBLE = mouth("M87 117q4-6 9 0t9 0t8-2"), FLAT = mouth("M91 116h18");
const GRIN = `<path d="M87 110h26q-2 15-13 15t-13-15z" fill="${INK}" ${S}/><path d="M94 121q6-5 12 0" fill="none" stroke="#ff8fa3" stroke-width="5" stroke-linecap="round"/>`;
const arms = (left: string, right: string) => `<path d="M70 118${left}M130 118${right}" ${L}/>`;
const LEGS = `<path d="M84 184l-3 36h-9M116 184l3 36h9" ${L}/>`;
const DROP = `<path d="M146 58q-9 13 0 16q9-3 0-16z" fill="#7cc4ff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
const page = (x: number, y: number, turn: number, inside: string) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect width="44" height="56" rx="4" fill="#fff" stroke="${INK}" stroke-width="4"/>${inside}</g>`;

/** What each pose adds: `back` sits behind the body, `front` over it, `tilt` turns the whole thing. */
const POSES: Record<Pose, { front: string; back?: string; tilt?: number; ghost?: boolean }> = {
  stand: { front: eyes(2, -1) + SMILE + arms("l-20 18", "l20 18") + LEGS },
  up: { front: shut(87, true) + shut(113, true) + GRIN + arms("l-26-38", "l26-38") + LEGS },
  hold: { front: eye(87, 0, -4, 11) + eye(113, 0, -4, 11) + `<ellipse cx="100" cy="118" rx="6" ry="8" fill="${INK}"/>` + `<path d="M84 184q-4 18-14 34M116 184q2 20 12 32" ${L}/>` + `<path d="M70 118Q32 62 72-8M130 118Q168 62 128-8" ${L}/><circle cx="72" cy="-9" r="7" fill="${INK}"/><circle cx="128" cy="-9" r="7" fill="${INK}"/>` },
  ZOOM: { tilt: 14, back: `<path d="M-10 66h46M-18 98h48M-8 130h40" ${L}/>`, front: eyes(4, 0) + GRIN + arms("l-24 6 2 18", "l22 10 10-18") + `<path d="M84 184l-20 16-14-10M116 184l16 14-4 24h12" ${L}/>` },
  SKIM: { front: `<path d="M72 82h56v7q0 14-13 14q-12 0-14-13h-2q-2 13-14 13q-13 0-13-14z" fill="${INK}"/><path d="M79 88l5 7M107 88l5 7" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + SMIRK + arms("l-18 14 12 12", "l22-2") + page(146, 82, 10, `<path d="M8 12h28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M8 23h28M8 33h28M8 43h18" stroke="#c9c9c4" stroke-width="4" stroke-linecap="round"/>`) + LEGS },
  CCCC: { front: eye(87, 2, 0) + shut(113) + SMIRK + arms("l-24-8", "l22-2") + page(146, 80, 8, [10, 22, 34, 46].map((y) => [8, 17.5, 27, 36.5].map((x, k) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${k === 2 ? INK : "none"}" stroke="${INK}" stroke-width="1.8"/>`).join("")).join("")) + `<g transform="translate(14 84) rotate(-14)"><rect width="32" height="32" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/>${[[9, 9], [23, 9], [16, 16], [9, 23], [23, 23]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${INK}"/>`).join("")}</g>` + LEGS },
  VIBE: { tilt: -6, back: `<path d="M60 86V56Q60-10 100-10T140 56v30" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>`, front: `<rect x="50" y="74" width="20" height="36" rx="9" fill="#7b5cff" ${S}/><rect x="130" y="74" width="20" height="36" rx="9" fill="#7b5cff" ${S}/>` + shut(87) + shut(113) + SMILE + arms("l-20 10-6-16", "l20 10 6-16") + `<path d="M172 60V28l18-5v31" ${L}/><circle cx="166" cy="61" r="6.5" fill="${INK}"/><circle cx="184" cy="55" r="6.5" fill="${INK}"/><path d="M12 48V22" ${L}/><circle cx="6" cy="49" r="6.5" fill="${INK}"/>` + LEGS },
  OOPS: { front: eye(85, 2, 1) + `<circle cx="115" cy="92" r="21" fill="#eaf6ff" ${S}/><circle cx="116" cy="93" r="10" fill="${INK}"/><circle cx="120" cy="89" r="3" fill="#fff"/><path d="M130 107l16 17" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` + mouth("M80 119q5-6 10 0t10-1") + arms("l-18 16 12 10", "q14 22 18 8") + `<path d="M52 56q-9 13 0 16q9-3 0-16z" fill="#7cc4ff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>` + LEGS },
  HMMM: { front: eyes(-3, -4) + `<path d="M77 76l16-3M105 70l17 6" ${L}/>` + mouth("M94 116h12") + arms("l-18 16 12 12", "l16 16-34-3") + `<circle cx="150" cy="52" r="5" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="162" cy="34" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M164 14q-14-2-12-14q2-13 16-12q6-9 18-6q13 1 14 12q12 4 8 14q-3 9-14 7q-14 5-30-1z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M170 0h0M181 0h0M192 0h0" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + LEGS },
  TICK: { back: `<path d="M150 104h42v112q0 14-14 14h-48q12-4 12-16z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M158 118h24M158 130h18M158 142h26M158 154h14M158 166h24M158 178h20M158 190h24M156 202h16" stroke="#a9a9a3" stroke-width="4" stroke-linecap="round"/>`, front: lids + mouth("M91 119q9-7 18 0") + arms("l-20 4 -6-14", "l22-6") + `<circle cx="32" cy="80" r="21" fill="#fff" ${S}/><path d="M32 68v12l9 6" ${L}/><path d="M26 54h12" ${L}/>` + DROP + LEGS },
  WAIT: { front: [87, 113].map((x) => `<path d="M${x} 92q3-3 4 1q0 6-6 5q-8-2-6-10q3-8 12-6q9 4 7 13" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`).join("") + WOBBLE + LEGS + arms("l-14 30 18 8", "l14 30-18 8") + `<path d="M100 152q-18-14-46-8v38q28-6 46 8q18-14 46-8v-38q-28-6-46 8z" fill="#fff" ${S}/><path d="M100 152v38M64 156q14-2 26 4M64 168q14-2 26 4M136 156q-14-2-26 4M136 168q-14-2-26 4" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>` },
  BOSS: { back: `<path d="M72 74q-44 60-40 132q24-12 40-4M128 74q44 60 40 132q-24-12-40-4" fill="#ef5350" ${S}/>`, front: `<path d="M70 14l-6-34 20 14 16-20 16 20 20-14-6 34z" fill="#ffb300" ${S}/>` + lids + SMIRK + arms("l-22 14 20 16", "l22 14-20 16") + LEGS },
  GONE: { ghost: true, front: `<ellipse cx="88" cy="90" rx="7" ry="10" fill="${INK}"/><ellipse cx="112" cy="90" rx="7" ry="10" fill="${INK}"/><ellipse cx="100" cy="114" rx="5" ry="7" fill="${INK}"/>` + arms("q-20 0-24-18", "q20 0 24-18") },
};

const pencilBody = (fill: string) =>
  `<path d="M70 52h60v110l-30 48-30-48z" fill="#f8e2bd" ${S}/>` +
  `<path d="M70 52h60v104q-10 15-20 0q-10 15-20 0q-10 15-20 0z" fill="${fill}"/><path d="M118 54v104q6 5 12-2V54z" fill="#000" opacity=".1"/>` +
  `<path d="M70 156q10 15 20 0q10 15 20 0q10 15 20 0" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M91 196l9 14 9-14q-9-6-18 0z" fill="${INK}"/><path d="M70 52h60v110l-30 48-30-48z" ${L}/>` +
  `<path d="M72 36V23Q72 8 87 8h26q15 0 15 15v13z" fill="#ff8fa3" ${S}/><rect x="66" y="35" width="68" height="18" rx="4" fill="#cdd2da" ${S}/><path d="M76 44h48" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
const ghostBody = `<path d="M70 200V30Q70 8 92 8h16q22 0 22 22v170q-10-16-20 0q-10 16-20 0q-10-16-20 0z" fill="#fff" fill-opacity=".85" ${S} stroke-dasharray="13 10"/><path d="M70 50h60" stroke="${INK}" stroke-width="4" stroke-dasharray="9 8"/><ellipse cx="100" cy="230" rx="34" ry="6" fill="${INK}" opacity=".15"/>`;

/** The picture as an image address. It has no outside parts, so it can also be drawn into a shared picture. */
export function pencil(pose: Pose, body = YELLOW) {
  const p = POSES[pose];
  const art = `<g transform="rotate(${p.tilt ?? 0} 100 120)">${p.back ?? ""}${p.ghost ? ghostBody : pencilBody(body)}${p.front}</g>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="540" viewBox="-20 -28 240 270">${art}</svg>`)}`;
}
