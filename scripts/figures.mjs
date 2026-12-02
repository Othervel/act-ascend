// Draws the question-pack figures as plain SVG into public/figures. Run: node scripts/figures.mjs
// Black and gray strokes on transparent, so the app can invert them in dark mode.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/figures/math/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const FONT = `font-family="Georgia, 'Times New Roman', serif" font-size="15" fill="#111"`;
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><g ${FONT} stroke-linecap="round">${body}</g></svg>\n`;
const text = (x, y, s, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${extra}>${s}</text>`;
const italic = (x, y, s, anchor = "middle") => text(x, y, s, anchor, `font-style="italic"`);
const line = (x1, y1, x2, y2, w = 2, color = "#111") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#111"/>`;
const r1 = (n) => Math.round(n * 10) / 10;
/** Angle arc around c from a1 to a2 degrees (counterclockwise, math convention). */
const arc = (c, r, a1, a2) => {
  const p = (a) => [r1(c[0] + r * Math.cos((a * Math.PI) / 180)), r1(c[1] - r * Math.sin((a * Math.PI) / 180))];
  return `<path d="M ${p(a1)} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${p(a2)}" fill="none" stroke="#111" stroke-width="1.5"/>`;
};

/** Coordinate grid with axes; returns [body, toPixel]. */
function grid(xmin, xmax, ymin, ymax, unit = 26, pad = 22) {
  const w = (xmax - xmin) * unit + pad * 2;
  const h = (ymax - ymin) * unit + pad * 2;
  const X = (x) => r1(pad + (x - xmin) * unit);
  const Y = (y) => r1(pad + (ymax - y) * unit);
  let b = "";
  for (let x = xmin; x <= xmax; x++) b += line(X(x), Y(ymin), X(x), Y(ymax), 1, "#d4d4d4");
  for (let y = ymin; y <= ymax; y++) b += line(X(xmin), Y(y), X(xmax), Y(y), 1, "#d4d4d4");
  b += line(X(xmin), Y(0), X(xmax), Y(0), 1.6) + line(X(0), Y(ymin), X(0), Y(ymax), 1.6);
  b += italic(X(xmax) - 4, Y(0) - 8, "x") + italic(X(0) + 10, Y(ymax) + 12, "y", "start");
  b += text(X(1), Y(0) + 17, "1", "middle", `font-size="12"`) + text(X(0) - 7, Y(1) + 4, "1", "end", `font-size="12"`);
  return { w, h, X, Y, body: b };
}

const figures = {
  "diag-line.svg": () => {
    const g = grid(-5, 5, -5, 5);
    const b = g.body + line(g.X(-1.5), g.Y(-5), g.X(3.5), g.Y(5), 2.5) + dot(g.X(0), g.Y(-2)) + dot(g.X(3), g.Y(4)) +
      text(g.X(0) + 9, g.Y(-2) + 18, "(0, −2)", "start") + text(g.X(3) - 9, g.Y(4) + 4, "(3, 4)", "end");
    return svg(g.w, g.h, b);
  },

  "diag-parabola.svg": () => {
    const g = grid(-2, 6, -2, 8);
    const pts = [];
    for (let x = -0.85; x <= 4.851; x += 0.05) pts.push(`${g.X(x)},${g.Y((x - 2) ** 2 - 1)}`);
    const b = g.body + `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.5"/>` +
      dot(g.X(2), g.Y(-1)) + dot(g.X(0), g.Y(3)) +
      text(g.X(2) + 10, g.Y(-1) + 18, "(2, −1)", "start") + text(g.X(0) - 9, g.Y(3) - 6, "(0, 3)", "end");
    return svg(g.w, g.h, b);
  },

  "diag-angles.svg": () => {
    // ℓ at y=70, m at y=190; transversal rises to the right at 65° from horizontal.
    const t = Math.tan((65 * Math.PI) / 180);
    const top = [200, 70], bot = [200 - 120 / t, 190];
    const ext = 45;
    const b = line(30, 70, 390, 70) + line(30, 190, 390, 190) +
      line(r1(bot[0] - ext / t), 190 + ext, r1(top[0] + ext / t), 70 - ext) +
      italic(398, 75, "ℓ", "start") + italic(398, 195, "m", "start") +
      // same-side interior angles, both to the right of the transversal and between the lines, marked with arcs
      arc(top, 24, 245, 360) + arc(bot, 24, 0, 65) +
      text(top[0] + 22, 100, "115°", "start") + text(r1(bot[0]) + 34, 178, "(2x + 15)°", "start");
    return svg(420, 250, b);
  },

  "diag-bars.svg": () => {
    const data = [["Ana", 3], ["Ben", 7], ["Cara", 4], ["Dev", 8], ["Eli", 3]];
    const x0 = 60, y0 = 250, unit = 24, bw = 40, gap = 26;
    let b = "";
    for (let v = 0; v <= 9; v++) b += line(x0, y0 - v * unit, x0 + 5 * (bw + gap) + gap, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="13"`);
    data.forEach(([name, v], i) => {
      const x = x0 + gap + i * (bw + gap);
      b += `<rect x="${x}" y="${y0 - v * unit}" width="${bw}" height="${v * unit}" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>` + text(x + bw / 2, y0 + 20, name, "middle", `font-size="14"`);
    });
    b += line(x0, y0, x0, y0 - 9 * unit - 6, 1.6) +
      text(22, y0 - 4.5 * unit, "Books read", "middle", `transform="rotate(-90 22 ${y0 - 4.5 * unit})" font-size="14"`) +
      text(x0 + (5 * (bw + gap) + gap) / 2, 26, "Summer reading", "middle", `font-weight="bold"`);
    return svg(420, 290, b);
  },

  "diag-trig.svg": () => {
    // A bottom-left, B bottom-right (right angle), C above B. AB = 12, BC = 5, AC = 13 (scaled by 22).
    const s = 22, A = [40, 160], B = [40 + 12 * s, 160], C = [40 + 12 * s, 160 - 5 * s];
    const b = `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<polyline points="${B[0] - 14},${B[1]} ${B[0] - 14},${B[1] - 14} ${B[0]},${B[1] - 14}" fill="none" stroke="#111" stroke-width="1.5"/>` +
      italic(A[0] - 6, A[1] + 18, "A") + italic(B[0] + 8, B[1] + 18, "B") + italic(C[0] + 10, C[1] + 2, "C", "start") +
      text(B[0] + 12, (B[1] + C[1]) / 2 + 5, "5", "start") + text((A[0] + C[0]) / 2 - 10, (A[1] + C[1]) / 2 - 10, "13");
    return svg(340, 190, b);
  },

  "diag-similar.svg": () => {
    // Same shape at scale 1 and 2.5: AB = 4, BC = 6 vs DE = 10, EF = x.
    const tri = (ox, oy, k) => [[ox, oy], [ox + 2 * k, oy - 2 * Math.sqrt(3) * k], [ox + (2 + Math.sqrt(24)) * k, oy]]; // angle A = 60°, BC exactly 1.5 × AB
    const small = tri(30, 220, 12), big = tri(150, 220, 30);
    const poly = (p) => `<polygon points="${p.map((q) => q.map(r1).join(",")).join(" ")}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>`;
    const mid = (p, q, dx, dy) => [r1((p[0] + q[0]) / 2 + dx), r1((p[1] + q[1]) / 2 + dy)];
    const [A, B, C] = small, [D, E, F] = big;
    const lab = (pt, s, it = false) => (it ? italic : text)(pt[0], pt[1], s);
    const b = poly(small) + poly(big) +
      lab([A[0] - 4, A[1] + 18], "A", true) + lab([B[0], B[1] - 8], "B", true) + lab([C[0] + 4, C[1] + 18], "C", true) +
      lab([D[0] - 4, D[1] + 18], "D", true) + lab([E[0], E[1] - 8], "E", true) + lab([F[0] + 4, F[1] + 18], "F", true) +
      lab(mid(A, B, -12, 4), "4") + lab(mid(B, C, 12, 2), "6") + lab(mid(D, E, -14, 4), "10") + lab(mid(E, F, 14, 2), "x", true);
    return svg(380, 245, b);
  },

  "diag-arc.svg": () => {
    const O = [130, 130], R = 95;
    const at = (deg) => [r1(O[0] + R * Math.cos((deg * Math.PI) / 180)), r1(O[1] - R * Math.sin((deg * Math.PI) / 180))];
    const A = at(-10), B = at(62);
    const b = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      `<path d="M ${A} A ${R} ${R} 0 0 0 ${B}" fill="none" stroke="#111" stroke-width="6" stroke-opacity="0.45"/>` +
      line(...O, ...A) + line(...O, ...B) + dot(...O) + dot(...A) + dot(...B) +
      `<path d="M ${at(-10).map((v, i) => r1(O[i] + (v - O[i]) * 0.26))} A ${R * 0.26} ${R * 0.26} 0 0 0 ${at(62).map((v, i) => r1(O[i] + (v - O[i]) * 0.26))}" fill="none" stroke="#111" stroke-width="1.5"/>` +
      text(O[0] + 30, O[1] - 10, "72°", "start", `font-size="13"`) + italic(O[0] - 14, O[1] + 6, "O") +
      italic(A[0] + 10, A[1] + 6, "A", "start") + italic(B[0] + 4, B[1] - 8, "B", "start") +
      text(r1((O[0] + A[0]) / 2), r1((O[1] + A[1]) / 2) + 20, "10");
    return svg(270, 260, b);
  },

  "diag-composite.svg": () => {
    const s = 26, x0 = 40, w = 10 * s, h = 6 * s, top = 40 + 5 * s;
    const b = `<path d="M ${x0} ${top} A ${w / 2} ${w / 2} 0 0 1 ${x0 + w} ${top} L ${x0 + w} ${top + h} L ${x0} ${top + h} Z" fill="#e5e7eb" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<line x1="${x0}" y1="${top}" x2="${x0 + w}" y2="${top}" stroke="#6b7280" stroke-width="1.5" stroke-dasharray="5 5"/>` +
      text(x0 + w / 2, top + h + 22, "10 ft") + text(x0 + w + 10, top + h / 2 + 5, "6 ft", "start");
    return svg(x0 + w + 60, top + h + 36, b);
  },
};

for (const [name, draw] of Object.entries(figures)) writeFileSync(new URL(name, OUT), draw());
console.log(`wrote ${Object.keys(figures).length} figures`);
