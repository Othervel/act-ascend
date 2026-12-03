// Draws the question-pack figures as plain SVG into public/figures. Run: node scripts/figures.mjs
// Black and gray strokes on transparent, so the app can invert them in dark mode.
import { mkdirSync, writeFileSync } from "node:fs";

const ROOT = new URL("../public/figures/", import.meta.url);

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

  /* ---------- Practice pack 1: math ---------- */

  "pm-lshape.svg": () => {
    const s = 24, ox = 50, oy = 230;
    const P = (x, y) => `${ox + x * s},${oy - y * s}`;
    const b = `<polygon points="${[P(0, 0), P(10, 0), P(10, 5), P(6, 5), P(6, 8), P(0, 8)].join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      text(ox + 5 * s, oy + 22, "10") + text(ox - 12, oy - 4 * s + 5, "8", "end") + text(ox + 3 * s, oy - 8 * s - 10, "6") + text(ox + 10 * s + 12, oy - 2.5 * s + 5, "5", "start");
    return svg(340, 265, b);
  },

  "pm-pie.svg": () => {
    const data = [["Math", 30, "#4b5563"], ["English", 25, "#9ca3af"], ["Science", 20, "#d1d5db"], ["History", 15, "#6b7280"], ["Art", 10, "#e5e7eb"]];
    const c = [150, 150], R = 110;
    let a = 90, b = "";
    const pt = (deg, r) => [r1(c[0] + r * Math.cos((deg * Math.PI) / 180)), r1(c[1] - r * Math.sin((deg * Math.PI) / 180))];
    for (const [name, pct, fill] of data) {
      const a2 = a - pct * 3.6;
      b += `<path d="M ${c} L ${pt(a, R)} A ${R} ${R} 0 ${pct > 50 ? 1 : 0} 1 ${pt(a2, R)} Z" fill="${fill}" stroke="#111" stroke-width="1.5"/>`;
      const [lx, ly] = pt((a + a2) / 2, R * 0.62);
      const dark = fill === "#4b5563" || fill === "#6b7280";
      b += text(lx, ly - 2, name, "middle", `font-size="13" ${dark ? 'fill="#fff"' : ""}`) + text(lx, ly + 14, `${pct}%`, "middle", `font-size="13" font-weight="bold" ${dark ? 'fill="#fff"' : ""}`);
      a = a2;
    }
    return svg(300, 300, b);
  },

  "pm-tri-angles.svg": () => {
    const A = [40, 230], AB = 280, B = [A[0] + AB, 230];
    const AC = (AB * Math.sin((67 * Math.PI) / 180)) / Math.sin((65 * Math.PI) / 180);
    const C = [r1(A[0] + AC * Math.cos((48 * Math.PI) / 180)), r1(A[1] - AC * Math.sin((48 * Math.PI) / 180))];
    const b = `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      arc(A, 30, 0, 48) + arc(B, 26, 113, 180) + arc(C, 24, 228, 293) +
      text(A[0] + 40, A[1] - 9, "48°", "start", `font-size="14"`) + text(B[0] - 34, B[1] - 9, "67°", "end", `font-size="14"`) + text(C[0], C[1] + 42, "x°", "middle", `font-size="14" font-style="italic"`);
    return svg(360, 255, b);
  },

  "pm-scatter.svg": () => {
    const X = (h) => r1(60 + h * 38), Y = (s) => r1(250 - (s - 50) * 4.4);
    let b = "";
    for (let s = 50; s <= 100; s += 10) b += line(X(0), Y(s), X(8), Y(s), 1, "#d4d4d4") + text(X(0) - 8, Y(s) + 5, s, "end", `font-size="12"`);
    for (let h = 0; h <= 8; h++) b += line(X(h), Y(50), X(h), Y(50) + 5, 1.4) + text(X(h), Y(50) + 20, h, "middle", `font-size="12"`);
    b += line(X(0), Y(50), X(8), Y(50), 1.6) + line(X(0), Y(50), X(0), Y(100), 1.6);
    const pts = [[1, 58], [1.5, 65], [2, 66], [3, 68], [3.5, 75], [4, 76], [5, 78], [5.5, 85], [6, 86], [7, 88], [7.5, 95], [8, 94]];
    b += `<line x1="${X(0)}" y1="${Y(55)}" x2="${X(8)}" y2="${Y(95)}" stroke="#111" stroke-width="1.8" stroke-dasharray="6 5"/>`;
    for (const [h, s] of pts) b += `<circle cx="${X(h)}" cy="${Y(s)}" r="4.5" fill="#6b7280" stroke="#111" stroke-width="1"/>`;
    b += text(X(4), 300, "Hours studied", "middle", `font-size="14"`) + text(18, Y(75), "Test score", "middle", `font-size="14" transform="rotate(-90 18 ${Y(75)})"`);
    return svg(390, 315, b);
  },

  "pm-ladder.svg": () => {
    const s = 17, base = [70, 250], wallX = 70 + 5 * s, top = [wallX, 250 - 12 * s];
    const b = line(20, 250, 260, 250, 2) + line(wallX, 250, wallX, 25, 5, "#6b7280") +
      line(base[0], base[1], top[0], top[1], 3) +
      `<polyline points="${wallX - 12},250 ${wallX - 12},238 ${wallX},238" fill="none" stroke="#111" stroke-width="1.4"/>` +
      text(r1((base[0] + wallX) / 2), 272, "5 ft") + text(r1((base[0] + top[0]) / 2) - 16, r1((base[1] + top[1]) / 2), "13 ft", "end") +
      italic(wallX + 12, r1((250 + top[1]) / 2) + 5, "h", "start") + text(wallX + 34, 40, "wall", "start", `font-size="13" fill="#555"`);
    return svg(270, 285, b);
  },

  "pm-cylinder.svg": () => {
    const cx = 130, rx = 80, ry = 22, top = 50, bot = 250;
    const b = `<path d="M ${cx - rx} ${top} L ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot} L ${cx + rx} ${top}" fill="#eef0f2" stroke="#111" stroke-width="2"/>` +
      `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="#e5e7eb" stroke="#111" stroke-width="2"/>` +
      `<path d="M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx + rx} ${bot}" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="5 5"/>` +
      line(cx, top, cx + rx, top, 1.6) + dot(cx, top) + text(cx + rx / 2, top - 6, "3") +
      line(cx + rx + 16, top, cx + rx + 16, bot, 1.2) + line(cx + rx + 10, top, cx + rx + 22, top, 1.2) + line(cx + rx + 10, bot, cx + rx + 22, bot, 1.2) +
      text(cx + rx + 26, (top + bot) / 2 + 5, "10", "start");
    return svg(260, 290, b);
  },

  "pm-graph.svg": () => {
    const g = grid(-5, 5, -4, 4);
    const pts = [[-4, -1], [-2, 3], [0, 1], [2, 1], [4, -3]];
    const b = g.body + `<polyline points="${pts.map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>` +
      pts.map(([x, y]) => dot(g.X(x), g.Y(y))).join("") + italic(g.X(-2) + 10, g.Y(3) - 6, "y = f(x)", "start");
    return svg(g.w, g.h, b);
  },

  "pm-segment.svg": () => {
    const g = grid(-5, 6, -4, 5);
    const b = g.body + line(g.X(-3), g.Y(4), g.X(5), g.Y(-2), 2.5) + dot(g.X(-3), g.Y(4)) + dot(g.X(5), g.Y(-2)) +
      text(g.X(-3) + 8, g.Y(4) - 9, "A(−3, 4)", "start") + text(g.X(5) - 6, g.Y(-2) + 22, "B(5, −2)", "end");
    return svg(g.w, g.h, b);
  },

  "pm-elevation.svg": () => {
    const eye = [40, 230], tx = 320, tan = Math.tan((35 * Math.PI) / 180), topY = r1(230 - 280 * tan);
    const b = line(20, 230, 360, 230, 2) + line(tx, 230, tx, topY, 4, "#6b7280") +
      `<circle cx="${tx}" cy="${topY - 4}" r="26" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>` +
      `<line x1="${eye[0]}" y1="${eye[1]}" x2="${tx}" y2="${topY}" stroke="#111" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      arc(eye, 42, 0, 35) + text(eye[0] + 48, 222, "35°", "start", `font-size="14"`) + text((eye[0] + tx) / 2, 252, "40 ft") +
      italic(tx + 12, (230 + topY) / 2 + 10, "h", "start") +
      `<polyline points="${tx - 12},230 ${tx - 12},218 ${tx},218" fill="none" stroke="#111" stroke-width="1.4"/>`;
    return svg(370, 265, b);
  },

  "pm-box.svg": () => {
    const X = (v) => r1(30 + (v - 10) * 10.5), y = 80;
    let b = line(X(10), 140, X(45), 140, 1.6);
    for (let v = 10; v <= 45; v += 5) b += line(X(v), 134, X(v), 146, 1.4) + text(X(v), 164, v, "middle", `font-size="12"`);
    b += line(X(12), y, X(18), y, 2) + line(X(30), y, X(41), y, 2) + line(X(12), y - 12, X(12), y + 12, 2) + line(X(41), y - 12, X(41), y + 12, 2) +
      `<rect x="${X(18)}" y="${y - 24}" width="${X(30) - X(18)}" height="48" fill="#e5e7eb" stroke="#111" stroke-width="2"/>` + line(X(24), y - 24, X(24), y + 24, 2.4);
    for (const v of [12, 18, 24, 30, 41]) b += text(X(v), y - 32, v, "middle", `font-size="13" font-weight="bold"`);
    return svg(420, 180, b);
  },

  "pm-inscribed.svg": () => {
    const c = [130, 130], R = 100, h = R / Math.SQRT2;
    const sq = [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]].map((p) => p.map(r1));
    const b = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      `<polygon points="${sq.map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2"/>` +
      line(c[0], c[1], sq[1][0], sq[1][1], 1.6) + dot(c[0], c[1]) + text(c[0] + 30, c[1] - 26, "5", "start") + italic(c[0] - 6, c[1] + 18, "O", "end");
    return svg(260, 260, b);
  },

  "pm-sine.svg": () => {
    const X = (t) => r1(40 + (t / (2 * Math.PI)) * 360), Y = (v) => r1(130 - v * 25);
    let b = "";
    for (const v of [-3, 3]) b += `<line x1="${X(0)}" y1="${Y(v)}" x2="${X(2 * Math.PI)}" y2="${Y(v)}" stroke="#d4d4d4" stroke-width="1" stroke-dasharray="4 4"/>` + text(X(0) - 8, Y(v) + 5, v === 3 ? "3" : "−3", "end", `font-size="12"`);
    b += line(X(0), Y(0), X(2 * Math.PI) + 10, Y(0), 1.6) + line(X(0), Y(-4.4), X(0), Y(4.4), 1.6);
    const ticks = [["π/2", 0.5], ["π", 1], ["3π/2", 1.5], ["2π", 2]];
    for (const [l, k] of ticks) b += line(X(k * Math.PI), Y(0) - 5, X(k * Math.PI), Y(0) + 5, 1.4) + text(X(k * Math.PI), Y(0) + 20, l, "middle", `font-size="12"`);
    const pts = [];
    for (let t = 0; t <= 2 * Math.PI + 0.001; t += Math.PI / 90) pts.push(`${X(t)},${Y(3 * Math.sin(2 * t))}`);
    b += `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.5"/>` + italic(X(2 * Math.PI) + 12, Y(0) + 5, "x", "start") + italic(X(0) + 8, Y(4.4) + 4, "y", "start");
    return svg(430, 260, b);
  },

  "pm-trapezoid.svg": () => {
    const s = 20, ox = 30, oy = 160;
    const P = (x, y) => [ox + x * s, oy - y * s];
    const pts = [P(0, 0), P(14, 0), P(11, 5), P(3, 5)];
    const b = `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<line x1="${P(3, 5)[0]}" y1="${P(3, 5)[1]}" x2="${P(3, 0)[0]}" y2="${P(3, 0)[1]}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      `<polyline points="${P(3, 0)[0] + 10},${oy} ${P(3, 0)[0] + 10},${oy - 10} ${P(3, 0)[0]},${oy - 10}" fill="none" stroke="#111" stroke-width="1.2"/>` +
      text(P(7, 0)[0], oy + 22, "14") + text(P(7, 5)[0], P(7, 5)[1] - 10, "8") + text(P(3, 2.5)[0] - 8, P(3, 2.5)[1] + 5, "5", "end");
    return svg(340, 195, b);
  },

  "pm-venn.svg": () => {
    const b = `<rect x="15" y="15" width="370" height="230" rx="10" fill="none" stroke="#111" stroke-width="2"/>` +
      `<circle cx="150" cy="135" r="85" fill="#9ca3af" fill-opacity="0.35" stroke="#111" stroke-width="2"/>` +
      `<circle cx="250" cy="135" r="85" fill="#4b5563" fill-opacity="0.25" stroke="#111" stroke-width="2"/>` +
      text(120, 42, "Soccer", "middle", `font-weight="bold"`) + text(280, 42, "Basketball", "middle", `font-weight="bold"`) +
      text(115, 142, "15", "middle", `font-size="20"`) + text(200, 142, "7", "middle", `font-size="20"`) + text(285, 142, "10", "middle", `font-size="20"`) +
      text(355, 232, "8", "middle", `font-size="20"`);
    return svg(400, 260, b);
  },

  "pm-shadow.svg": () => {
    // Drawn to scale (8 px per foot) so the sun's rays are parallel: 6 ft casts 4 ft, 27 ft casts 18 ft.
    const g = 250, k = 8, px = 50, tx = 180;
    const b = line(10, g, 350, g, 2) +
      line(px, g, px, g - 6 * k, 4, "#6b7280") + `<circle cx="${px}" cy="${g - 6 * k - 6}" r="6" fill="#6b7280"/>` +
      `<line x1="${px}" y1="${g - 6 * k}" x2="${px + 4 * k}" y2="${g}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      text(px - 10, g - 20, "6 ft", "end") + text(px + 2 * k, g + 20, "4 ft") +
      line(tx, g, tx, g - 27 * k, 6, "#6b7280") + `<circle cx="${tx}" cy="${g - 27 * k}" r="18" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>` +
      `<line x1="${tx}" y1="${g - 27 * k}" x2="${tx + 18 * k}" y2="${g}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      italic(tx - 14, g - 13.5 * k, "h", "end") + text(tx + 9 * k, g + 20, "18 ft");
    return svg(360, 275, b);
  },

  "pm-table.svg": () => {
    const cols = [20, 150, 240, 330, 420], rows = [20, 60, 100, 140, 180];
    const cells = [["", "Yes", "No", "Total"], ["10th grade", "28", "32", "60"], ["11th grade", "42", "18", "60"], ["Total", "70", "50", "120"]];
    let b = `<rect x="20" y="20" width="400" height="160" fill="none" stroke="#111" stroke-width="2"/>` + `<rect x="20" y="20" width="400" height="40" fill="#e5e7eb"/>`;
    for (const x of cols.slice(1, -1)) b += line(x, 20, x, 180, 1.4);
    for (const y of rows.slice(1, -1)) b += line(20, y, 420, y, 1.4);
    b += `<rect x="20" y="20" width="400" height="160" fill="none" stroke="#111" stroke-width="2"/>`;
    cells.forEach((r, i) => r.forEach((c, j) => { b += text(j === 0 ? cols[0] + 10 : (cols[j] + cols[j + 1]) / 2, rows[i] + 26, c, j === 0 ? "start" : "middle", i === 0 || j === 0 ? `font-weight="bold"` : ""); }));
    return svg(440, 200, b);
  },

  "pm-projectile.svg": () => {
    const X = (t) => r1(60 + t * 80), Y = (h) => r1(250 - h * 3.2);
    let b = "";
    for (let h = 16; h <= 64; h += 16) b += line(X(0), Y(h), X(4), Y(h), 1, "#d4d4d4") + text(X(0) - 8, Y(h) + 5, h, "end", `font-size="12"`);
    for (let t = 1; t <= 4; t++) b += line(X(t), Y(0), X(t), Y(0) + 5, 1.4) + text(X(t), Y(0) + 20, t, "middle", `font-size="12"`);
    b += line(X(0), Y(0), X(4.2), Y(0), 1.6) + line(X(0), Y(0), X(0), Y(72), 1.6) + text(X(0) - 8, Y(0) + 5, "0", "end", `font-size="12"`);
    const pts = [];
    for (let t = 0; t <= 4.0001; t += 0.05) pts.push(`${X(t)},${Y(-16 * t * t + 64 * t)}`);
    b += `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.5"/>` +
      text(X(2), 300, "Time (seconds)", "middle", `font-size="14"`) + text(16, Y(36), "Height (feet)", "middle", `font-size="14" transform="rotate(-90 16 ${Y(36)})"`);
    return svg(420, 315, b);
  },

  "pm-hexagon.svg": () => {
    const c = [130, 125], R = 100;
    const pts = Array.from({ length: 6 }, (_, k) => [r1(c[0] + R * Math.cos((k * 60 * Math.PI) / 180)), r1(c[1] - R * Math.sin((k * 60 * Math.PI) / 180))]);
    const v = pts[0];
    const b = `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      arc(v, 22, 120, 240) + italic(v[0] - 30, v[1] + 5, "x°", "end");
    return svg(260, 250, b);
  },

  /* ---------- Practice pack 1: reading ---------- */

  "reading/pr-heat.svg": () => {
    const data = [["Dark asphalt", 140], ["Concrete", 115], ["White roof", 100], ["Grass in sun", 95], ["Under a tree", 85]];
    const x0 = 70, y0 = 285, unit = 1.6, bw = 52, gap = 22;
    let b = text(240, 24, "Surface temperatures on a sunny afternoon", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 150; v += 25) b += line(x0, y0 - v * unit, x0 + 5 * (bw + gap) + gap, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="12"`);
    data.forEach(([name, v], i) => {
      const x = x0 + gap + i * (bw + gap);
      b += `<rect x="${x}" y="${y0 - v * unit}" width="${bw}" height="${v * unit}" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>` +
        text(x + bw / 2, y0 - v * unit - 6, v, "middle", `font-size="12" font-weight="bold"`) + text(x + bw / 2, y0 + 18, name, "middle", `font-size="12"`);
    });
    b += line(x0, y0, x0, y0 - 150 * unit - 4, 1.6) + text(22, y0 - 75 * unit, "Temperature (°F)", "middle", `font-size="13" transform="rotate(-90 22 ${y0 - 75 * unit})"`) +
      text(240, y0 + 40, "Illustrative data", "middle", `font-size="11" fill="#555" font-style="italic"`);
    return svg(470, 335, b);
  },
};

// Bare names go in math/; others name their folder, e.g. "reading/pr-heat.svg".
for (const [name, draw] of Object.entries(figures)) {
  const file = new URL(name.includes("/") ? name : `math/${name}`, ROOT);
  mkdirSync(new URL(".", file), { recursive: true });
  writeFileSync(file, draw());
}
console.log(`wrote ${Object.keys(figures).length} figures`);
