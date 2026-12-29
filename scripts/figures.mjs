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

/** Data table with a caption: col widths in px, rows of strings. */
function tbl(x, y, caption, head, rows, cols, fs = 14) {
  const rh = 30, w = cols.reduce((a, c) => a + c, 0), h = rh * (rows.length + 1);
  const xs = cols.reduce((a, c) => [...a, a[a.length - 1] + c], [x]);
  let b = text(x + w / 2, y, caption, "middle", `font-weight="bold"`) + `<rect x="${x}" y="${y + 10}" width="${w}" height="${rh}" fill="#e5e7eb"/>`;
  for (const cx of xs.slice(1, -1)) b += line(cx, y + 10, cx, y + 10 + h, 1.2);
  for (let i = 1; i <= rows.length; i++) b += line(x, y + 10 + i * rh, x + w, y + 10 + i * rh, i === 1 ? 1.6 : 1, i === 1 ? "#111" : "#9ca3af");
  b += `<rect x="${x}" y="${y + 10}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="1.8"/>`;
  [head, ...rows].forEach((r, i) => r.forEach((c, j) => { b += text((xs[j] + xs[j + 1]) / 2, y + 10 + i * rh + 20, c, "middle", `font-size="${fs}"${i === 0 ? ` font-weight="bold"` : ""}`); }));
  return b;
}

/** Line graph with gridlines, markers and optional end labels. */
function plot({ x0, y0, w, h, xmin, xmax, xstep, ymin, ymax, ystep, ygrid = ystep, title, xlabel, ylabel, series }) {
  const X = (v) => r1(x0 + ((v - xmin) / (xmax - xmin)) * w), Y = (v) => r1(y0 - ((v - ymin) / (ymax - ymin)) * h);
  let b = text(x0 + w / 2, y0 - h - 16, title, "middle", `font-weight="bold"`);
  for (let v = ymin; v <= ymax + 1e-9; v += ygrid) b += line(x0, Y(v), x0 + w, Y(v), 1, v === ymin ? "#111" : "#e5e7eb");
  for (let v = ymin; v <= ymax + 1e-9; v += ystep) b += line(x0, Y(v), x0 + w, Y(v), 1, v === ymin ? "#111" : "#c4c4c4") + text(x0 - 8, Y(v) + 4, v, "end", `font-size="12"`);
  for (let v = xmin; v <= xmax + 1e-9; v += xstep) b += line(X(v), y0, X(v), y0 - h, 1, "#e5e7eb") + line(X(v), y0, X(v), y0 + 5, 1.4) + text(X(v), y0 + 19, v, "middle", `font-size="12"`);
  b += line(x0, y0, x0, y0 - h, 1.6) + text(x0 + w / 2, y0 + 40, xlabel, "middle", `font-size="13"`) +
    text(x0 - 46, y0 - h / 2, ylabel, "middle", `font-size="13" transform="rotate(-90 ${x0 - 46} ${y0 - h / 2})"`);
  const mark = (m, x, y) => m === "square" ? `<rect x="${x - 4.5}" y="${y - 4.5}" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1.8"/>`
    : m === "triangle" ? `<polygon points="${x},${y - 6} ${x + 5.5},${y + 4} ${x - 5.5},${y + 4}" fill="#6b7280" stroke="#111" stroke-width="1.2"/>` : dot(x, y);
  for (const s of series) {
    b += `<polyline points="${s.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` + s.pts.map(([x, y]) => mark(s.marker, X(x), Y(y))).join("");
    if (s.label) { const [lx, ly] = s.pts[s.pts.length - 1]; b += text(X(lx) + 10, Y(ly) + 5 + (s.dy ?? 0), s.label, "start", `font-size="13" font-weight="bold"`); }
  }
  return b;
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
      `<polygon points="${tx},${topY} ${tx + 18},${topY + 75} ${tx - 18},${topY + 75}" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>` +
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
      line(px, g, px, g - 6 * k, 4, "#6b7280") + `<circle cx="${px}" cy="${g - 6 * k + 6}" r="6" fill="#6b7280"/>` +
      `<line x1="${px}" y1="${g - 6 * k}" x2="${px + 4 * k}" y2="${g}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      text(px - 10, g - 20, "6 ft", "end") + text(px + 2 * k, g + 20, "4 ft") +
      line(tx, g, tx, g - 27 * k, 6, "#6b7280") + `<polygon points="${tx},${g - 27 * k} ${tx + 18},${g - 18 * k} ${tx - 18},${g - 18 * k}" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>` +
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

  /* ---------- Practice pack 2: math ---------- */

  "m2-parallelogram.svg": () => {
    const s = 20, ox = 30, oy = 170, P = (x, y) => [r1(ox + x * s), r1(oy - y * s)], dx = Math.sqrt(13);
    const pts = [P(0, 0), P(10, 0), P(10 + dx, 6), P(dx, 6)];
    const b = `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<line x1="${P(dx, 6)[0]}" y1="${P(dx, 6)[1]}" x2="${P(dx, 0)[0]}" y2="${oy}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      `<polyline points="${P(dx, 0)[0] + 10},${oy} ${P(dx, 0)[0] + 10},${oy - 10} ${P(dx, 0)[0]},${oy - 10}" fill="none" stroke="#111" stroke-width="1.2"/>` +
      text(P(5, 0)[0], oy + 22, "10") + text(P(dx / 2, 3)[0] - 10, P(dx / 2, 3)[1] + 5, "7", "end") + text(P(dx, 3)[0] + 8, P(dx, 3)[1] + 5, "6", "start");
    return svg(340, 200, b);
  },

  "m2-numberline.svg": () => {
    const X = (v) => 30 + (v + 5) * 36, y = 50;
    let b = line(X(-5) - 16, y, X(5) + 16, y, 1.6) +
      `<polygon points="${X(-5) - 22},${y} ${X(-5) - 12},${y - 6} ${X(-5) - 12},${y + 6}" fill="#111"/>`;
    for (let v = -5; v <= 5; v++) b += line(X(v), y - 7, X(v), y + 7, 1.4) + text(X(v), y + 26, v < 0 ? `−${-v}` : v, "middle", `font-size="13"`);
    b += line(X(-2), y, X(5) + 14, y, 5) + `<polygon points="${X(5) + 26},${y} ${X(5) + 12},${y - 9} ${X(5) + 12},${y + 9}" fill="#111"/>` +
      `<circle cx="${X(-2)}" cy="${y}" r="7" fill="#111"/>`;
    return svg(430, 90, b);
  },

  "m2-circle.svg": () => {
    const c = [130, 125], R = 100;
    const b = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#eef0f2" stroke="#111" stroke-width="2"/>` +
      line(c[0] - R, c[1], c[0] + R, c[1], 1.8) + dot(c[0], c[1]) + text(c[0], c[1] - 12, "14");
    return svg(260, 250, b);
  },

  "m2-line.svg": () => {
    const g = grid(-5, 5, -5, 5);
    const b = g.body + line(g.X(-1), g.Y(5), g.X(4), g.Y(-5), 2.5) + dot(g.X(0), g.Y(3)) + dot(g.X(2), g.Y(-1)) +
      text(g.X(0) + 9, g.Y(3) - 6, "(0, 3)", "start") + text(g.X(2) + 10, g.Y(-1) + 4, "(2, −1)", "start");
    return svg(g.w, g.h, b);
  },

  "m2-iso.svg": () => {
    const h = 200, hb = r1(h * Math.tan((20 * Math.PI) / 180)), top = [150, 30], L = [150 - hb, 230], R = [150 + hb, 230];
    const tick = (p, q) => {
      const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const n = [(-(q[1] - p[1]) / len) * 8, ((q[0] - p[0]) / len) * 8];
      return line(r1(m[0] - n[0]), r1(m[1] - n[1]), r1(m[0] + n[0]), r1(m[1] + n[1]), 2);
    };
    const b = `<polygon points="${[top, R, L].map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      tick(top, L) + tick(top, R) + arc(top, 34, 250, 290) + text(150, 88, "40°") +
      arc(R, 30, 110, 180) + text(R[0] - 42, 222, "x°", "end");
    return svg(300, 260, b);
  },

  "m2-rain.svg": () => {
    const data = [["Jan", 3], ["Feb", 4], ["Mar", 6], ["Apr", 5], ["May", 2], ["Jun", 1]];
    const x0 = 70, y0 = 260, unit = 30, step = 60, X = (i) => x0 + 35 + i * step;
    let b = text(240, 24, "Monthly rainfall", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 7; v++) b += line(x0, y0 - v * unit, x0 + 6 * step + 10, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="13"`);
    b += line(x0, y0, x0, y0 - 7 * unit - 4, 1.6) +
      `<polyline points="${data.map(([, v], i) => `${X(i)},${y0 - v * unit}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>`;
    data.forEach(([m, v], i) => { b += dot(X(i), y0 - v * unit) + text(X(i), y0 + 20, m, "middle", `font-size="13"`); });
    b += text(24, y0 - 3.5 * unit, "Rainfall (inches)", "middle", `font-size="13" transform="rotate(-90 24 ${y0 - 3.5 * unit})"`);
    return svg(460, 290, b);
  },

  "m2-30tri.svg": () => {
    const A = [40, 210], B = [r1(40 + 300 * Math.cos(Math.PI / 6)), 210], C = [B[0], 60];
    const b = `<polygon points="${[A, B, C].map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<polyline points="${B[0] - 14},210 ${B[0] - 14},196 ${B[0]},196" fill="none" stroke="#111" stroke-width="1.4"/>` +
      arc(A, 46, 0, 30) + text(A[0] + 54, 202, "30°", "start", `font-size="14"`) +
      text(r1((A[0] + C[0]) / 2) - 10, r1((A[1] + C[1]) / 2) - 8, "10", "end") + italic(B[0] + 12, 140, "x", "start");
    return svg(330, 240, b);
  },

  "m2-table.svg": () => {
    const cols = [20, 100, 170, 240, 310, 380], rows = [20, 60, 100];
    const cells = [["x", "0", "1", "2", "3"], ["f(x)", "5", "8", "11", "14"]];
    let b = `<rect x="20" y="20" width="80" height="80" fill="#e5e7eb"/>`;
    for (const x of cols.slice(1, -1)) b += line(x, 20, x, 100, 1.4);
    b += line(20, 60, 380, 60, 1.4) + `<rect x="20" y="20" width="360" height="80" fill="none" stroke="#111" stroke-width="2"/>`;
    cells.forEach((r, i) => r.forEach((c, j) => { b += text((cols[j] + cols[j + 1]) / 2, rows[i] + 26, c, "middle", j === 0 ? `font-style="italic" font-weight="bold"` : ""); }));
    return svg(400, 120, b);
  },

  "m2-cone.svg": () => {
    const cx = 150, base = 220, apex = 50, rx = 120, ry = 26;
    const b = `<path d="M ${cx - rx} ${base} L ${cx} ${apex} L ${cx + rx} ${base} A ${rx} ${ry} 0 0 1 ${cx - rx} ${base} Z" fill="#eef0f2" stroke="#111" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${cx - rx} ${base} A ${rx} ${ry} 0 0 1 ${cx + rx} ${base}" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="5 5"/>` +
      `<line x1="${cx}" y1="${apex}" x2="${cx}" y2="${base}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      line(cx, base, cx + rx, base, 1.6) + dot(cx, base) +
      `<polyline points="${cx + 12},${base} ${cx + 12},${base - 12} ${cx},${base - 12}" fill="none" stroke="#111" stroke-width="1.2"/>` +
      text(cx - 8, (apex + base) / 2 + 5, "4", "end") + text(cx + rx / 2, base - 8, "3");
    return svg(300, 265, b);
  },

  "m2-inscribed-angle.svg": () => {
    const c = [150, 145], R = 105, at = (a) => [r1(c[0] + R * Math.cos((a * Math.PI) / 180)), r1(c[1] - R * Math.sin((a * Math.PI) / 180))];
    const A = at(235), B = at(345), C = at(110);
    const dir = (p) => (Math.atan2(-(p[1] - C[1]), p[0] - C[0]) * 180) / Math.PI;
    let a1 = dir(A), a2 = dir(B);
    if (a1 < 0) a1 += 360;
    if (a2 < 0) a2 += 360;
    const [lo, hi] = [Math.min(a1, a2), Math.max(a1, a2)];
    const mid = ((lo + hi) / 2) * (Math.PI / 180);
    const lab = (a, s) => { const p = [c[0] + (R + 20) * Math.cos((a * Math.PI) / 180), c[1] - (R + 20) * Math.sin((a * Math.PI) / 180) + 5]; return italic(r1(p[0]), r1(p[1]), s); };
    const b = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      `<path d="M ${A} A ${R} ${R} 0 0 0 ${B}" fill="none" stroke="#111" stroke-width="4.5"/>` +
      line(C[0], C[1], A[0], A[1], 2) + line(C[0], C[1], B[0], B[1], 2) + dot(A[0], A[1]) + dot(B[0], B[1]) + dot(C[0], C[1]) +
      arc(C, 30, lo, hi) + text(r1(C[0] + 46 * Math.cos(mid)), r1(C[1] - 46 * Math.sin(mid) + 5), "x°") +
      lab(235, "A") + lab(345, "B") + lab(110, "C") + text(at(290)[0] + 18, at(290)[1] + 24, "110°", "start");
    return svg(320, 300, b);
  },

  "m2-scatter-neg.svg": () => {
    const pts = [[0.5, 28], [1, 26], [1.5, 24.5], [2, 22], [3, 20], [3.5, 17], [4.5, 15.5], [5, 13.5], [6, 11], [7, 9], [8, 7.5], [9, 5]];
    const x0 = 70, y0 = 250, X = (v) => x0 + v * 30, Y = (v) => y0 - v * 7;
    let b = "";
    for (let v = 0; v <= 30; v += 5) b += line(x0, Y(v), X(10), Y(v), 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, Y(v) + 5, v, "end", `font-size="12"`);
    for (let v = 0; v <= 10; v += 2) b += line(X(v), y0, X(v), y0 + 5, 1.4) + text(X(v), y0 + 20, v, "middle", `font-size="12"`);
    b += line(x0, y0, x0, Y(30) - 4, 1.6) + pts.map(([x, y]) => dot(X(x), Y(y))).join("") +
      text(X(5), y0 + 44, "Age of car (years)", "middle", `font-size="14"`) +
      text(24, Y(15), "Value ($ thousands)", "middle", `font-size="14" transform="rotate(-90 24 ${Y(15)})"`);
    return svg(400, 310, b);
  },

  "m2-sector.svg": () => {
    const c = [140, 150], R = 110, p = (a) => [r1(c[0] + R * Math.cos((a * Math.PI) / 180)), r1(c[1] - R * Math.sin((a * Math.PI) / 180))];
    const b = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      `<path d="M ${c} L ${p(0)} A ${R} ${R} 0 0 0 ${p(120)} Z" fill="#9ca3af" fill-opacity="0.55" stroke="#111" stroke-width="2" stroke-linejoin="round"/>` +
      dot(c[0], c[1]) + arc(c, 26, 0, 120) + text(c[0] + 18, c[1] - 34, "120°", "start", `font-size="14"`) + text(c[0] + R / 2, c[1] + 20, "6");
    return svg(280, 290, b);
  },

  "m2-circle-grid.svg": () => {
    const g = grid(-2, 6, -5, 3);
    // The circle crosses the y-axis right at the "1" tick label, so drop that label; the x-axis "1" still gives the scale.
    const b = g.body.replace(`<text x="${g.X(0) - 7}" y="${g.Y(1) + 4}" text-anchor="end" font-size="12">1</text>`, "") + `<circle cx="${g.X(2)}" cy="${g.Y(-1)}" r="${3 * 26}" fill="none" stroke="#111" stroke-width="2.5"/>` + dot(g.X(2), g.Y(-1));
    return svg(g.w, g.h, b);
  },

  "m2-histogram.svg": () => {
    const data = [["60–69", 3], ["70–79", 7], ["80–89", 8], ["90–99", 2]];
    const x0 = 70, y0 = 250, unit = 24, bw = 76;
    let b = text(x0 + 2 * bw, 24, "Quiz scores", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 9; v++) b += line(x0, y0 - v * unit, x0 + 4 * bw + 10, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="13"`);
    data.forEach(([r, v], i) => {
      const x = x0 + i * bw;
      b += `<rect x="${x}" y="${y0 - v * unit}" width="${bw}" height="${v * unit}" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>` + text(x + bw / 2, y0 + 20, r, "middle", `font-size="13"`);
    });
    b += line(x0, y0, x0, y0 - 9 * unit - 4, 1.6) + text(x0 + 2 * bw, y0 + 44, "Score", "middle", `font-size="14"`) +
      text(24, y0 - 4.5 * unit, "Number of students", "middle", `font-size="13" transform="rotate(-90 24 ${y0 - 4.5 * unit})"`);
    return svg(400, 310, b);
  },

  "m2-two-lines.svg": () => {
    const g = grid(-4, 5, -4, 5);
    const b = g.body + line(g.X(-4), g.Y(-3), g.X(4), g.Y(5), 2.5) + line(g.X(-0.5), g.Y(5), g.X(4), g.Y(-4), 2.5) + dot(g.X(1), g.Y(2)) +
      italic(g.X(-3.9), g.Y(0.4), "y = x + 1", "start") + italic(g.X(3.4) + 6, g.Y(-3), "y = −2x + 4", "start");
    return svg(g.w + 40, g.h, b);
  },

  "m2-box3d.svg": () => {
    const s = 22, fx = 40, fy = 200, w = 12 * s, h = 3 * s, dx = 50, dy = -36;
    const FBL = [fx, fy], FBR = [fx + w, fy], FTL = [fx, fy - h], FTR = [fx + w, fy - h];
    const sh = (p) => [p[0] + dx, p[1] + dy], BBL = sh(FBL), BBR = sh(FBR), BTL = sh(FTL), BTR = sh(FTR);
    const poly = (ps, fill) => `<polygon points="${ps.map((p) => p.join(",")).join(" ")}" fill="${fill}" stroke="#111" stroke-width="2" stroke-linejoin="round"/>`;
    const dash = (p, q) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#111" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    const b = poly([FTL, FTR, BTR, BTL], "#e5e7eb") + poly([FBR, BBR, BTR, FTR], "#d1d5db") + poly([FBL, FBR, FTR, FTL], "#eef0f2") +
      dash(FBL, BBL) + dash(BBL, BBR) + dash(BBL, BTL) +
      `<line x1="${FBL[0]}" y1="${FBL[1]}" x2="${BTR[0]}" y2="${BTR[1]}" stroke="#111" stroke-width="2.4" stroke-dasharray="8 5"/>` +
      text(fx + w / 2, fy + 22, "12") + text(fx - 8, fy - h / 2 + 5, "3", "end") + text(FBR[0] + dx / 2 + 10, FBR[1] + dy / 2 + 12, "4", "start");
    return svg(380, 230, b);
  },

  "m2-unit-circle.svg": () => {
    const c = [150, 150], R = 100, P = [r1(c[0] + R * Math.cos((150 * Math.PI) / 180)), r1(c[1] - R * Math.sin((150 * Math.PI) / 180))];
    const b = line(25, c[1], 275, c[1], 1.6) + line(c[0], 275, c[0], 25, 1.6) + italic(272, c[1] - 8, "x") + italic(c[0] + 12, 32, "y", "start") +
      `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      line(c[0], c[1], P[0], P[1], 2.2) + dot(P[0], P[1]) + dot(c[0], c[1]) + arc(c, 26, 0, 150) +
      italic(r1(c[0] + 40 * Math.cos((75 * Math.PI) / 180)), r1(c[1] - 40 * Math.sin((75 * Math.PI) / 180)), "θ") +
      italic(P[0] - 8, P[1] - 10, "P", "end") + italic(c[0] - 8, c[1] + 20, "O", "end") +
      text(c[0] + R + 4, c[1] + 18, "1", "start", `font-size="12"`);
    return svg(300, 300, b);
  },

  "m2-region.svg": () => {
    const g = grid(-4, 4, -4, 4);
    const shade = [[-4, -4], [-3, -4], [4, 3], [4, 4], [-4, 4]].map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(" ");
    const b = `<polygon points="${shade}" fill="#9ca3af" fill-opacity="0.45"/>` + g.body +
      `<line x1="${g.X(-3)}" y1="${g.Y(-4)}" x2="${g.X(4)}" y2="${g.Y(3)}" stroke="#111" stroke-width="2.5" stroke-dasharray="9 6"/>`;
    return svg(g.w, g.h, b);
  },

  /* ---------- Practice pack 2: reading ---------- */

  "reading/pr2-lake.svg": () => {
    const data = [[0, 24], [2, 23.5], [4, 23], [6, 20], [8, 12], [10, 7], [12, 5.5], [16, 4.5], [20, 4]];
    const x0 = 80, yTop = 70, X = (t) => x0 + t * 12, Y = (d) => yTop + d * 12;
    let b = text(235, 22, "Summer temperature in a deep lake", "middle", `font-weight="bold"`);
    for (let t = 0; t <= 25; t += 5) b += line(X(t), Y(0), X(t), Y(20), 1, t ? "#d4d4d4" : "#111") + text(X(t), Y(0) - 8, t, "middle", `font-size="12"`);
    for (let d = 0; d <= 20; d += 4) b += line(X(0), Y(d), X(25), Y(d), 1, d ? "#d4d4d4" : "#111") + text(X(0) - 8, Y(d) + 4, d, "end", `font-size="12"`);
    b += `<polyline points="${data.map(([d, t]) => `${X(t)},${Y(d)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>` +
      data.map(([d, t]) => dot(X(t), Y(d))).join("") +
      text(X(12.5), 46, "Water temperature (°C)", "middle", `font-size="13"`) +
      text(32, Y(10), "Depth (m)", "middle", `font-size="13" transform="rotate(-90 32 ${Y(10)})"`) +
      text(X(12.5), Y(20) + 30, "Illustrative data", "middle", `font-size="11" fill="#555" font-style="italic"`);
    return svg(420, 340, b);
  },

  /* ---------- Science practice set 1 ---------- */

  "science/s1-light.svg": () => {
    const data = [["Red", 18], ["Blue", 14], ["Green", 8], ["White", 20]];
    const x0 = 70, y0 = 270, unit = 8, bw = 56, gap = 30;
    let b = text(230, 24, "Figure 1: Average height after 14 days", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 25; v += 5) b += line(x0, y0 - v * unit, x0 + 4 * (bw + gap) + gap, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="12"`);
    data.forEach(([n, v], i) => {
      const x = x0 + gap + i * (bw + gap);
      b += `<rect x="${x}" y="${y0 - v * unit}" width="${bw}" height="${v * unit}" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>` + text(x + bw / 2, y0 + 20, n, "middle", `font-size="13"`);
    });
    b += line(x0, y0, x0, y0 - 25 * unit - 4, 1.6) + text(x0 + 2 * (bw + gap) + gap / 2, y0 + 42, "Light color", "middle", `font-size="13"`) +
      text(24, y0 - 12.5 * unit, "Height (cm)", "middle", `font-size="13" transform="rotate(-90 24 ${y0 - 12.5 * unit})"`);
    b += tbl(90, 345, "Table 1", ["Light color", "Days to first true leaf"], [["Red", "5"], ["Blue", "4"], ["Green", "7"], ["White", "4"]], [130, 170]);
    return svg(460, 520, b);
  },

  "science/s2-pendulum.svg": () => {
    let b = tbl(40, 30, "Table 1 (Study 1)", ["Length (m)", "Period (s)"], [["0.25", "1.00"], ["0.50", "1.42"], ["1.00", "2.01"], ["2.00", "2.84"]], [120, 120]);
    b += tbl(40, 250, "Table 2 (Study 2)", ["Mass (g)", "Period (s)"], [["50", "2.01"], ["100", "2.01"], ["200", "2.00"], ["400", "2.01"]], [120, 120]);
    b += tbl(40, 470, "Table 3 (Study 3)", ["Release angle", "Period (s)"], [["5°", "2.00"], ["10°", "2.01"], ["20°", "2.02"], ["40°", "2.07"]], [120, 120]);
    return svg(320, 680, b);
  },

  "science/s3-solubility.svg": () => {
    const T = [0, 20, 40, 60, 80, 100];
    return svg(480, 400, plot({ x0: 80, y0: 330, w: 330, h: 290, xmin: 0, xmax: 100, xstep: 20, ymin: 0, ymax: 250, ystep: 50, ygrid: 10,
      title: "Figure 1: Solubility in water", xlabel: "Temperature (°C)", ylabel: "Solubility (g per 100 g water)",
      series: [
        { pts: T.map((t, i) => [t, [13, 32, 64, 110, 169, 246][i]]), marker: "circle", label: "KNO₃" },
        { pts: T.map((t, i) => [t, [28, 34, 40, 46, 51, 56][i]]), marker: "square", label: "KCl" },
        { pts: T.map((t, i) => [t, [36, 36, 37, 37, 38, 40][i]]), marker: "triangle", label: "NaCl", dy: 16 },
      ] }));
  },

  "science/s4-enzyme.svg": () => {
    const e1 = plot({ x0: 80, y0: 260, w: 300, h: 200, xmin: 10, xmax: 60, xstep: 10, ymin: 0, ymax: 35, ystep: 5,
      title: "Figure 1 (Experiment 1, pH 7)", xlabel: "Temperature (°C)", ylabel: "O₂ in 1 min (mL)",
      series: [{ pts: [[10, 8], [20, 15], [30, 24], [40, 30], [50, 18], [60, 4]], marker: "circle" }] });
    const e2 = plot({ x0: 80, y0: 590, w: 300, h: 200, xmin: 3, xmax: 11, xstep: 2, ymin: 0, ymax: 35, ystep: 5,
      title: "Figure 2 (Experiment 2, 30°C)", xlabel: "pH", ylabel: "O₂ in 1 min (mL)",
      series: [{ pts: [[3, 2], [5, 12], [7, 24], [9, 16], [11, 3]], marker: "square" }] });
    return svg(420, 650, e1 + e2);
  },

  "science/s6-altitude.svg": () =>
    svg(540, 330, tbl(20, 30, "Table 1", ["Altitude (km)", "Pressure (kPa)", "Air temp. (°C)", "Water boils at (°C)"],
      [["0", "101.3", "15", "100"], ["2", "79.5", "2", "93"], ["4", "61.6", "−11", "87"], ["6", "47.2", "−24", "80"], ["8", "35.6", "−37", "73"], ["10", "26.5", "−50", "66"], ["12", "19.4", "−56", "60"]],
      [110, 120, 120, 150], 13)),

  "science/s7-tablet.svg": () => {
    let b = plot({ x0: 80, y0: 250, w: 300, h: 190, xmin: 10, xmax: 50, xstep: 10, ymin: 0, ymax: 70, ystep: 10,
      title: "Figure 1 (Study 1): Whole tablet, 200 mL", xlabel: "Water temperature (°C)", ylabel: "Time to dissolve (s)",
      series: [{ pts: [[10, 62], [20, 45], [30, 33], [40, 24], [50, 18]], marker: "circle" }] });
    b += tbl(60, 330, "Table 1 (Study 2): 20°C, 200 mL", ["Tablet form", "Time (s)"], [["Whole", "45"], ["4 pieces", "31"], ["Powder", "19"]], [160, 120]);
    b += tbl(60, 510, "Table 2 (Study 3): Whole tablet, 20°C", ["Water volume (mL)", "Time (s)"], [["100", "46"], ["200", "45"], ["400", "44"]], [160, 120]);
    return svg(420, 680, b);
  },

  /* ---------- Science practice set 2 ---------- */

  "science/s2a-lake.svg": () => {
    const D = [0, 5, 10, 15, 20, 25];
    const g = (y0, title, ylabel, ymax, ystep, ygrid, july, nov) => plot({ x0: 80, y0, w: 300, h: 220, xmin: 0, xmax: 25, xstep: 5, ymin: 0, ymax, ystep, ygrid, title, xlabel: "Depth (m)", ylabel,
      series: [
        { pts: D.map((d, i) => [d, july[i]]), marker: "circle", label: "July" },
        { pts: D.map((d, i) => [d, nov[i]]), marker: "square", label: "November" },
      ] });
    return svg(480, 640, g(270, "Figure 1: Water temperature", "Temperature (°C)", 26, 2, 1, [24, 22, 12, 7, 6, 6], [9, 9, 9, 9, 8, 8]) +
      g(590, "Figure 2: Dissolved oxygen", "DO (mg/L)", 12, 1, 1, [8, 8, 6, 3, 1, 0], [11, 11, 11, 11, 10, 10]));
  },

  "science/s2b-wires.svg": () => svg(320, 650,
    tbl(20, 30, "Table 1 (Study 1): Nichrome, 0.50 mm", ["Length (m)", "Resistance (Ω)"], [["0.5", "2.8"], ["1.0", "5.6"], ["1.5", "8.4"], ["2.0", "11.2"]], [130, 150]) +
    tbl(20, 250, "Table 2 (Study 2): Nichrome, 1.0 m", ["Diameter (mm)", "Resistance (Ω)"], [["0.25", "22.4"], ["0.50", "5.6"], ["1.00", "1.4"]], [130, 150]) +
    tbl(20, 440, "Table 3 (Study 3): 1.0 m, 0.50 mm", ["Metal", "Resistance (Ω)"], [["Copper", "0.09"], ["Tungsten", "0.29"], ["Iron", "0.50"], ["Nichrome", "5.60"]], [130, 150])),

  "science/s2d-decay.svg": () => {
    const s = (half) => [0, 5, 10, 15, 20, 25, 30, 35, 40].map((t) => [t, 100 * 0.5 ** (t / half)]);
    return svg(460, 400, plot({ x0: 80, y0: 330, w: 300, h: 290, xmin: 0, xmax: 40, xstep: 5, ymin: 0, ymax: 100, ystep: 10,
      title: "Figure 1: Isotope remaining", xlabel: "Time (days)", ylabel: "Percent remaining",
      series: [
        { pts: s(5), marker: "circle", label: "X", dy: 2 },
        { pts: s(10), marker: "square", label: "Y", dy: -3 },
        { pts: s(20), marker: "triangle", label: "Z" },
      ] }));
  },

  /* ---------- Practice pack 3: math ---------- */

  "m3-rect-diag.svg": () => {
    const s = 30, x = 30, y = 30, w = 8 * s, h = 6 * s;
    const b = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef0f2" stroke="#111" stroke-width="2.2"/>` +
      line(x, y + h, x + w, y, 2) + text(x + w / 2, y + h + 22, "8") + text(x + w + 10, y + h / 2 + 5, "6", "start") +
      italic(x + w / 2 - 6, y + h / 2 - 8, "d", "end");
    return svg(310, 255, b);
  },

  "m3-bar-sales.svg": () => {
    const data = [["Cookies", 24], ["Brownies", 18], ["Muffins", 30], ["Pies", 12]];
    const x0 = 60, y0 = 250, unit = 6, bw = 60, gap = 28;
    let b = text(230, 24, "Items sold at the bake sale", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 35; v += 5) b += line(x0, y0 - v * unit, x0 + 4 * (bw + gap) + gap, y0 - v * unit, 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, y0 - v * unit + 5, v, "end", `font-size="12"`);
    data.forEach(([n, v], i) => {
      const x = x0 + gap + i * (bw + gap);
      b += `<rect x="${x}" y="${y0 - v * unit}" width="${bw}" height="${v * unit}" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>` + text(x + bw / 2, y0 + 20, n, "middle", `font-size="13"`);
    });
    b += line(x0, y0, x0, y0 - 35 * unit - 4, 1.6) + text(22, y0 - 17.5 * unit, "Number sold", "middle", `font-size="13" transform="rotate(-90 22 ${y0 - 17.5 * unit})"`);
    return svg(440, 280, b);
  },

  "m3-angles-line.svg": () => {
    const c = [190, 150], a = 120, t = (a * Math.PI) / 180;
    const b = line(20, 150, 360, 150, 2.2) + line(c[0], c[1], r1(c[0] + 150 * Math.cos(t)), r1(c[1] - 150 * Math.sin(t)), 2.2) + dot(c[0], c[1]) +
      arc(c, 30, 0, a) + arc(c, 42, a, 180) + text(c[0] + 38, c[1] - 30, "(3x)°", "start") + text(c[0] - 78, c[1] - 12, "(x + 20)°", "end");
    return svg(380, 180, b);
  },

  "m3-coord-tri.svg": () => {
    const g = grid(-2, 7, -1, 5);
    const b = `<polygon points="${g.X(0)},${g.Y(0)} ${g.X(6)},${g.Y(0)} ${g.X(0)},${g.Y(4)}" fill="#9ca3af" fill-opacity="0.45" stroke="#111" stroke-width="2.4"/>` + g.body +
      dot(g.X(6), g.Y(0)) + dot(g.X(0), g.Y(4)) + text(g.X(6), g.Y(0) + 20, "(6, 0)") + text(g.X(0) - 8, g.Y(4) - 4, "(0, 4)", "end");
    return svg(g.w, g.h, b);
  },

  "m3-dotplot.svg": () => {
    const counts = [3, 5, 4, 2, 1], X = (v) => 60 + v * 70, y0 = 200;
    let b = line(30, y0, 370, y0, 1.6);
    counts.forEach((n, v) => {
      b += line(X(v), y0, X(v), y0 + 6, 1.4) + text(X(v), y0 + 24, v, "middle", `font-size="13"`);
      for (let k = 0; k < n; k++) b += `<circle cx="${X(v)}" cy="${y0 - 16 - k * 22}" r="8" fill="#111"/>`;
    });
    b += text(200, y0 + 48, "Number of pets", "middle", `font-size="14"`);
    return svg(400, 265, b);
  },

  "m3-similar.svg": () => {
    const s1 = 24, s2 = 60;
    const T = (ox, oy, s) => [[ox, oy], [ox + 4 * s, oy], [ox, oy - 3 * s]];
    const A = T(30, 220, s1), B = T(170, 220, s2 * 0.75);
    const poly = (p) => `<polygon points="${p.map((q) => q.map(r1).join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>`;
    const sq = (p) => `<polyline points="${p[0] + 10},${p[1]} ${p[0] + 10},${p[1] - 10} ${p[0]},${p[1] - 10}" fill="none" stroke="#111" stroke-width="1.2"/>`;
    const b = poly(A) + poly(B) + sq(A[0]) + sq(B[0]) +
      text(30 + 2 * s1, 242, "4") + text(22, 220 - 1.5 * s1 + 5, "3", "end") +
      text(170 + 2 * s2 * 0.75, 242, "10") + italic(162, 220 - 1.5 * s2 * 0.75 + 5, "x", "end");
    return svg(380, 255, b);
  },

  "m3-slope-line.svg": () => {
    const g = grid(-4, 6, -2, 6);
    const b = g.body + line(g.X(-4), g.Y(0), g.X(6), g.Y(5), 2.5) + dot(g.X(-2), g.Y(1)) + dot(g.X(4), g.Y(4)) +
      text(g.X(-2) - 6, g.Y(1) - 10, "(−2, 1)", "end") + text(g.X(4) + 4, g.Y(4) + 22, "(4, 4)", "start");
    return svg(g.w, g.h, b);
  },

  "m3-window.svg": () => {
    const s = 28, x = 60, y = 90, w = 4 * s, h = 6 * s;
    const b = `<path d="M ${x} ${y} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y} Z" fill="#d1d5db" stroke="#111" stroke-width="2.2"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef0f2" stroke="#111" stroke-width="2.2"/>` +
      text(x + w / 2, y + h + 22, "4 ft") + text(x + w + 10, y + h / 2 + 5, "6 ft", "start");
    return svg(260, 300, b);
  },

  "m3-parabola.svg": () => {
    const g = grid(-3, 5, -5, 4);
    const pts = [];
    for (let x = -2; x <= 4.0001; x += 0.05) pts.push(`${g.X(x)},${g.Y(x * x - 2 * x - 3)}`);
    const b = g.body + `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.5"/>` +
      dot(g.X(-1), g.Y(0)) + dot(g.X(3), g.Y(0)) + italic(g.X(4.1), g.Y(1.2), "y = f(x)", "start");
    return svg(g.w + 50, g.h, b);
  },

  "m3-exp-graph.svg": () => {
    const g = grid(-2, 4, -1, 9);
    g.body = g.body.replace(`<text x="${g.X(0) - 7}" y="${g.Y(1) + 4}" text-anchor="end" font-size="12">1</text>`, "");
    const pts = [];
    for (let x = -2; x <= 3.17; x += 0.05) pts.push(`${g.X(x)},${g.Y(2 ** x)}`);
    const b = g.body + `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.5"/>` +
      [[0, 1], [1, 2], [2, 4], [3, 8]].map(([x, y]) => dot(g.X(x), g.Y(y)) + text(g.X(x) + 8, g.Y(y) + 4, `(${x}, ${y})`, "start", `font-size="13"`)).join("");
    return svg(g.w + 20, g.h, b);
  },

  "m3-trig.svg": () => {
    const A = [40, 200], B = [280, 200], C = [280, 100];
    const b = `<polygon points="${[A, B, C].map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<polyline points="268,200 268,188 280,188" fill="none" stroke="#111" stroke-width="1.4"/>` + arc(A, 40, 0, 22.6) +
      italic(A[0] + 48, 194, "θ", "start") + text(160, 222, "12") + text(292, 155, "5", "start") + text(150, 138, "13", "end");
    return svg(320, 235, b);
  },

  "m3-chord.svg": () => {
    const c = [140, 140], s = 8, R = 13 * s;
    const b = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      line(c[0] - 12 * s, c[1] + 5 * s, c[0] + 12 * s, c[1] + 5 * s, 2.4) +
      `<line x1="${c[0]}" y1="${c[1]}" x2="${c[0]}" y2="${c[1] + 5 * s}" stroke="#111" stroke-width="1.4" stroke-dasharray="5 4"/>` +
      line(c[0], c[1], c[0] + 12 * s, c[1] + 5 * s, 1.6) + dot(c[0], c[1]) +
      `<polyline points="${c[0] + 10},${c[1] + 5 * s} ${c[0] + 10},${c[1] + 5 * s - 10} ${c[0]},${c[1] + 5 * s - 10}" fill="none" stroke="#111" stroke-width="1.2"/>` +
      text(c[0] - 8, c[1] + 2.5 * s + 5, "5", "end") + text(c[0] + 6 * s + 4, c[1] + 2.5 * s - 6, "13", "start") + italic(c[0] - 10, c[1] - 8, "O", "end");
    return svg(280, 280, b);
  },

  "m3-prism.svg": () => {
    const F = [[40, 220], [160, 220], [40, 140]], d = [150, -60], sh = (p) => [p[0] + d[0], p[1] + d[1]];
    const Bk = F.map(sh);
    const poly = (ps, fill) => `<polygon points="${ps.map((p) => p.join(",")).join(" ")}" fill="${fill}" stroke="#111" stroke-width="2" stroke-linejoin="round"/>`;
    const b = poly([F[1], Bk[1], Bk[2], F[2]], "#d1d5db") + poly(F, "#eef0f2") +
      `<line x1="${Bk[0][0]}" y1="${Bk[0][1]}" x2="${Bk[2][0]}" y2="${Bk[2][1]}" stroke="#111" stroke-width="1.2" stroke-dasharray="5 4"/>` +
      `<line x1="${F[0][0]}" y1="${F[0][1]}" x2="${Bk[0][0]}" y2="${Bk[0][1]}" stroke="#111" stroke-width="1.2" stroke-dasharray="5 4"/>` +
      `<line x1="${Bk[0][0]}" y1="${Bk[0][1]}" x2="${Bk[1][0]}" y2="${Bk[1][1]}" stroke="#111" stroke-width="1.2" stroke-dasharray="5 4"/>` +
      `<polyline points="50,220 50,210 40,210" fill="none" stroke="#111" stroke-width="1.2"/>` +
      text(100, 242, "6") + text(30, 185, "4", "end") + text(F[1][0] + d[0] / 2 + 12, F[1][1] + d[1] / 2 + 14, "10", "start");
    return svg(360, 260, b);
  },

  "m3-two-way.svg": () => {
    const cols = [20, 140, 240, 340, 440], rows = [20, 60, 100, 140, 180];
    const cells = [["", "Sports", "Music", "Total"], ["9th grade", "20", "15", "35"], ["10th grade", "25", "10", "35"], ["Total", "45", "25", "70"]];
    let b = `<rect x="20" y="20" width="420" height="40" fill="#e5e7eb"/>`;
    for (const x of cols.slice(1, -1)) b += line(x, 20, x, 180, 1.4);
    for (const y of rows.slice(1, -1)) b += line(20, y, 440, y, 1.4);
    b += `<rect x="20" y="20" width="420" height="160" fill="none" stroke="#111" stroke-width="2"/>`;
    cells.forEach((r, i) => r.forEach((c, j) => { b += text(j === 0 ? cols[0] + 10 : (cols[j] + cols[j + 1]) / 2, rows[i] + 26, c, j === 0 ? "start" : "middle", i === 0 || j === 0 ? `font-weight="bold"` : ""); }));
    return svg(460, 200, b);
  },

  "m3-travel.svg": () => svg(460, 340, plot({ x0: 90, y0: 270, w: 320, h: 220, xmin: 0, xmax: 5, xstep: 1, ymin: 0, ymax: 250, ystep: 50,
    title: "A family's road trip", xlabel: "Time (hours)", ylabel: "Distance from home (miles)",
    series: [{ pts: [[0, 0], [2, 120], [3, 120], [5, 240]], marker: "circle" }] })),

  /* ---------- Math set 4 ---------- */

  "m4-gate-arc.svg": () => {
    const O = [185, 190], R = 150, at = (d, r = R) => [r1(O[0] + r * Math.cos((d * Math.PI) / 180)), r1(O[1] - r * Math.sin((d * Math.PI) / 180))];
    const [ox, oy] = at(135);
    const b = `<path d="M ${at(0)} A ${R} ${R} 0 0 0 ${at(135)}" fill="none" stroke="#111" stroke-width="1.8" stroke-dasharray="7 6"/>` +
      line(...O, ...at(0), 4) + line(...O, ox, oy, 4, "#6b7280") + arc(O, 34, 0, 135) + dot(...O) +
      text(O[0] + R / 2 + 12, O[1] + 24, "8 ft") + text(O[0] + 18, O[1] - 46, "3π/4", "middle", `font-size="17"`) +
      text(O[0], O[1] + 24, "hinge") + text(O[0] + R, O[1] + 24, "closed") + text(ox - 4, oy - 12, "open");
    return svg(370, 225, b);
  },

  "m4-ramp.svg": () => {
    // Drawn to scale: rise 4, surface 9.
    const s = 30, run = Math.sqrt(65) * s, A = [30, 160], B = [r1(30 + run), 160], C = [B[0], 160 - 4 * s];
    const b = `<polygon points="${[A, B, C].map((p) => p.join(",")).join(" ")}" fill="#eef0f2" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<polyline points="${B[0] - 12},160 ${B[0] - 12},148 ${B[0]},148" fill="none" stroke="#111" stroke-width="1.4"/>` + arc(A, 44, 0, 26.4) +
      italic(A[0] + 54, 152, "θ", "start") + text(B[0] + 12, 105, "4 ft", "start") + text(A[0] + run / 2 - 12, 88, "9 ft", "end");
    return svg(330, 185, b);
  },

  "m4-nested.svg": () => {
    // Drawn to scale: AD = 6, DB = 4, DE = 9, BC = 15.
    const s = 18, t = (68 * Math.PI) / 180, B = [45, 205], A = [r1(45 + 10 * s * Math.cos(t)), r1(205 - 10 * s * Math.sin(t))], C = [45 + 15 * s, 205];
    const on = (P) => [r1(A[0] + 0.6 * (P[0] - A[0])), r1(A[1] + 0.6 * (P[1] - A[1]))], D = on(B), E = on(C);
    const b = `<polygon points="${[A, B, C].map((p) => p.join(",")).join(" ")}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` + line(...D, ...E, 2.2) +
      italic(A[0], A[1] - 8, "A") + italic(B[0] - 6, B[1] + 18, "B") + italic(C[0] + 6, C[1] + 18, "C") + italic(D[0] - 10, D[1] + 5, "D", "end") + italic(E[0] + 10, E[1] - 2, "E", "start") +
      text((A[0] + D[0]) / 2 - 10, (A[1] + D[1]) / 2 + 4, "6", "end") + text((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2 + 6, "4", "end") +
      text((D[0] + E[0]) / 2, D[1] - 8, "9") + italic((B[0] + C[0]) / 2, B[1] + 20, "x");
    return svg(345, 235, b);
  },

  "m4-wave.svg": () => {
    const X = (t) => r1(45 + (t / (2 * Math.PI)) * 320), Y = (v) => r1(195 - v * 27);
    let b = "";
    for (let v = -2; v <= 6; v++) b += line(X(0), Y(v), X(2 * Math.PI) + 6, Y(v), 1, "#d4d4d4") + text(X(0) - 9, Y(v) + 4, `${v}`.replace("-", "−"), "end", `font-size="13"`);
    b += line(X(0), Y(0), X(2 * Math.PI) + 12, Y(0), 1.6) + line(X(0), Y(-2.4), X(0), Y(6.6), 1.6);
    for (const [l, k] of [["π/2", 0.5], ["π", 1], ["3π/2", 1.5], ["2π", 2]]) b += line(X(k * Math.PI), Y(0) - 5, X(k * Math.PI), Y(0) + 5, 1.4) + text(X(k * Math.PI), Y(-2) + 20, l, "middle", `font-size="13"`);
    const pts = [];
    for (let i = 0; i <= 180; i++) { const t = (i * Math.PI) / 90; pts.push(`${X(t)},${Y(3 * Math.sin(2 * t) + 2)}`); }
    b += `<polyline points="${pts.join(" ")}" fill="none" stroke="#111" stroke-width="2.6"/>` + italic(X(2 * Math.PI) + 16, Y(0) + 5, "x", "start") + italic(X(0) + 9, Y(6.6) + 8, "y", "start");
    return svg(400, 280, b);
  },

  "m4-tangent.svg": () => {
    // Drawn to scale: angle APO = 34°, so angle AOP = 56° and OP = R / cos 56°.
    const O = [115, 140], R = 88, at = (d) => [r1(O[0] + R * Math.cos((d * Math.PI) / 180)), r1(O[1] - R * Math.sin((d * Math.PI) / 180))];
    const A = at(56), B = at(0), C = at(195), P = [r1(O[0] + R / Math.cos((56 * Math.PI) / 180)), O[1]];
    const b = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="#111" stroke-width="2"/>` +
      line(...P, ...A, 2.2) + line(...P, ...O, 2.2) + line(...O, ...A) + line(...C, ...A) + line(...C, ...B) + arc(P, 28, 146, 180) +
      [O, A, B, C, P].map((p) => dot(...p)).join("") + text(P[0] - 33, P[1] - 7, "34°", "end", `font-size="14"`) +
      italic(O[0] - 4, O[1] - 10, "O", "end") + italic(A[0] + 4, A[1] - 11, "A", "start") + italic(B[0] + 7, B[1] + 19, "B", "start") + italic(C[0] - 10, C[1] + 8, "C", "end") + italic(P[0] + 10, P[1] + 5, "P", "start");
    return svg(300, 245, b);
  },

  "m4-compose.svg": () => {
    const g = grid(-1, 6, -1, 7, 28);
    g.body = g.body.replaceAll(`font-size="12"`, `font-size="13"`);
    const pts = [[0, 4], [1, 6], [2, 1], [3, 5], [4, 2], [5, 3]];
    let b = g.body + `<polyline points="${pts.map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>` +
      pts.map(([x, y]) => dot(g.X(x), g.Y(y))).join("") + italic(g.X(1) + 12, g.Y(6) - 4, "y = f(x)", "start");
    for (const v of [2, 3, 4, 5]) b += text(g.X(v), g.Y(0) + 17, v, "middle", `font-size="13"`);
    for (const v of [2, 3, 4, 5, 6]) b += text(g.X(0) - 7, g.Y(v) + 4, v, "end", `font-size="13"`);
    b += tbl(12, g.h + 12, "Values of g(x)", ["x", "1", "2", "3", "4", "5"], [["g(x)", "7", "8", "4", "3", "1"]], [50, 34, 34, 34, 34, 34], 15);
    return svg(g.w + 10, g.h + 92, b);
  },

  "m4-museum.svg": () => svg(400, 180,
    tbl(20, 28, "Museum visitors", ["", "Rented a guide", "No guide", "Total"], [["Member", "28", "52", "80"], ["Not a member", "42", "78", "120"], ["Total", "70", "130", "200"]], [110, 110, 80, 60])),

  "m4-law-sines.svg": () => {
    // Drawn to scale: A = 45°, B = 60°, C = 75°, BC = 8.
    const s = 26, k = (8 * s) / Math.sin(Math.PI / 4), AB = k * Math.sin((75 * Math.PI) / 180), AC = k * Math.sin(Math.PI / 3);
    const A = [30, 205], B = [r1(30 + AB), 205], C = [r1(30 + AC * Math.SQRT1_2), r1(205 - AC * Math.SQRT1_2)];
    const b = `<polygon points="${[A, B, C].map((p) => p.join(",")).join(" ")}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` +
      arc(A, 32, 0, 45) + arc(C, 28, 225, 300) + text(A[0] + 40, 192, "45°", "start") + text(C[0] - 4, C[1] + 48, "75°") +
      italic(A[0] - 6, 223, "A") + italic(B[0] + 6, 223, "B") + italic(C[0], C[1] - 9, "C") +
      text((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2, "8", "start") + italic((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2, "x", "end");
    return svg(345, 235, b);
  },

  "m4-stretch.svg": () => {
    const g = grid(-1, 9, -1, 5, 36);
    g.body = g.body.replaceAll(`font-size="12"`, `font-size="15"`);
    const path = (pts, dash) => `<polyline points="${pts.map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.6" stroke-linejoin="round" ${dash}/>` + pts.map(([x, y]) => dot(g.X(x), g.Y(y))).join("");
    let b = g.body + path([[0, 0], [1, 3], [3, 1]], "") + path([[1, 0], [3, 3], [7, 1]], `stroke-dasharray="8 7"`) + italic(g.X(1) - 2, g.Y(3) - 12, "y = f(x)") + italic(g.X(3) + 6, g.Y(3) - 12, "y = g(x)", "start");
    for (const v of [2, 3, 4, 5, 6, 7, 8]) b += text(g.X(v), g.Y(0) + 17, v, "middle", `font-size="15"`);
    for (const v of [2, 3, 4]) b += text(g.X(0) - 7, g.Y(v) + 4, v, "end", `font-size="15"`);
    return svg(g.w, g.h, b);
  },

  /* ---------- Science set 3 ---------- */

  "science/s3a-sediment.svg": () => {
    const x0 = 75, y0 = 330, w = 330, h = 275, X = (d) => r1(x0 + ((Math.log10(d) + 2) / 3) * w), Y = (v) => r1(y0 - (v / 110) * h);
    let b = text(x0 + w / 2, 26, "Figure 1: Pickup speed of quartz grains", "middle", `font-weight="bold"`);
    for (let v = 0; v <= 110; v += 10) b += line(x0, Y(v), x0 + w, Y(v), 1, v ? "#d4d4d4" : "#111") + text(x0 - 8, Y(v) + 4, v, "end", `font-size="13"`);
    for (const dec of [0.01, 0.1, 1]) for (let k = 1; k <= 9; k++) b += line(X(dec * k), y0, X(dec * k), y0 - h, k === 1 ? 1.4 : 1, k === 1 ? "#9ca3af" : "#d4d4d4");
    b += line(X(10), y0, X(10), y0 - h, 1.4, "#9ca3af");
    for (const d of [0.01, 0.1, 1, 10]) b += line(X(d), y0, X(d), y0 + 6, 1.6) + text(X(d), y0 + 21, d, "middle", `font-size="13"`);
    b += line(x0, y0, x0, y0 - h, 1.6) + text(x0 + w / 2, y0 + 43, "Grain diameter (mm, logarithmic scale)", "middle", `font-size="14"`) +
      text(24, y0 - h / 2, "Pickup speed (cm/s)", "middle", `font-size="14" transform="rotate(-90 24 ${y0 - h / 2})"`);
    const pts = [[0.01, 80], [0.02, 56], [0.05, 34], [0.1, 24], [0.2, 20], [0.5, 22], [1, 30], [2, 45], [5, 72], [10, 105]];
    b += `<polyline points="${pts.map(([d, v]) => `${X(d)},${Y(v)}`).join(" ")}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>` + pts.map(([d, v]) => dot(X(d), Y(v))).join("") +
      tbl(50, 410, "Table 1: Usual flow speed near the bed (cm/s)", ["Site", "Dry season", "Flood"], [["1", "15", "38"], ["2", "26", "60"], ["3", "40", "95"], ["4", "12", "27"]], [80, 130, 130], 15);
    return svg(440, 585, b);
  },

  "science/s3b-helmet.svg": () => {
    const cx = 210, top = 78, plate = 184;
    let b = text(210, 24, "Figure 1: Drop tower", "middle", `font-weight="bold"`) +
      `<rect x="${cx - 95}" y="${plate}" width="190" height="16" fill="#6b7280" stroke="#111" stroke-width="1.5"/>` + text(cx, plate + 34, "flat steel plate", "middle", `font-size="14"`) +
      line(cx - 75, plate, cx - 75, 40, 5, "#6b7280") + text(cx - 86, 140, "guide rail", "end", `font-size="14"`) +
      line(cx - 75, top - 10, cx - 36, top - 10, 4) +
      // liner: ring under and around the headform, cut flat at the top
      `<path d="M ${cx - 38} ${top - 8} A 38 38 0 0 0 ${cx + 38} ${top - 8} L ${cx + 25} ${top - 8} A 25 25 0 0 1 ${cx - 25} ${top - 8} Z" fill="#d1d5db" stroke="#111" stroke-width="1.6"/>` +
      `<circle cx="${cx}" cy="${top - 8}" r="25" fill="#fff" stroke="#111" stroke-width="1.8"/><rect x="${cx - 6}" y="${top - 14}" width="12" height="12" fill="#111"/>` +
      line(cx + 4, top - 10, cx + 70, 50, 1.2) + text(cx + 74, 53, "sensor", "start", `font-size="14"`) +
      line(cx + 22, top - 2, cx + 70, 75, 1.2) + text(cx + 74, 79, "headform (5.0 kg)", "start", `font-size="14"`) +
      line(cx + 27, top + 9, cx + 70, 100, 1.2) + text(cx + 74, 105, "foam liner", "start", `font-size="14"`);
    const y1 = top + 30;
    b += line(cx, y1 + 2, cx, plate - 2, 1.4) + `<polygon points="${cx},${y1 + 1} ${cx - 5},${y1 + 11} ${cx + 5},${y1 + 11}" fill="#111"/><polygon points="${cx},${plate - 1} ${cx - 5},${plate - 11} ${cx + 5},${plate - 11}" fill="#111"/>` +
      text(cx + 10, (y1 + plate) / 2 + 5, "2.0 m", "start") + text(cx, plate + 54, "(not drawn to scale)", "middle", `font-size="12" fill="#444"`);
    const head = (h) => [h, "Peak (multiples of g)", "Liner mass (grams)"], cols = [120, 150, 134];
    b += tbl(8, 266, "Table 1 (Test 1): Foam density 60 kg/m³", head("Thickness (mm)"), [["10", "410", "60"], ["15", "310", "90"], ["20", "260", "120"], ["25", "235", "150"], ["30", "222", "180"], ["35", "216", "210"]], cols) +
      tbl(8, 512, "Table 2 (Test 2): Thickness 25 mm", head("Density (kg/m³)"), [["30", "300", "75"], ["45", "245", "113"], ["60", "235", "150"], ["90", "290", "225"]], cols);
    return svg(420, 680, b);
  },

  "science/s3c-shrimp.svg": () => svg(440, 610,
    plot({ x0: 80, y0: 300, w: 325, h: 250, xmin: 0, xmax: 70, xstep: 5, ymin: 0, ymax: 100, ystep: 10, title: "Figure 1 (Study 1): Hatching at 25°C", xlabel: "Salinity (g/L)", ylabel: "Percent hatched after 48 hours",
      series: [{ pts: [[5, 48], [15, 72], [25, 84], [35, 80], [50, 60], [70, 28]], marker: "circle" }] }) +
    tbl(30, 378, "Table 1 (Study 2): Hatching at 25 g/L", ["Temperature (°C)", "Cysts placed", "Cysts hatched"], [["10", "200", "6"], ["15", "250", "55"], ["20", "160", "96"], ["25", "250", "210"], ["30", "200", "176"], ["35", "150", "72"]], [135, 120, 125], 15)),

  "m5-chord.svg": () => {
    const O = [150, 140], r = 117; // 9 px per inch: radius 13, half chord 12, distance 5
    const A = [O[0] - 108, O[1] + 45], B = [O[0] + 108, O[1] + 45];
    return svg(300, 285, `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" stroke="#111" stroke-width="2"/>` + line(...A, ...B, 2.5) + line(...O, ...A) + dot(...O) +
      italic(O[0] + 10, O[1] - 8, "O", "start") + italic(A[0] - 10, A[1] + 16, "A", "end") + italic(B[0] + 10, B[1] + 16, "B", "start") + text(88, 150, "13") + text(O[0], A[1] + 22, "24"));
  },

  "science/s4a-turbine.svg": () => {
    const cols = [170, 170];
    return svg(360, 604,
      tbl(10, 22, "Table 1 (Experiment 1): 20°, 5 m/s", ["Number of blades", "Power (W)"], [["2", "1.8"], ["3", "2.4"], ["4", "2.6"], ["6", "2.3"]], cols) +
      tbl(10, 212, "Table 2 (Experiment 2): 3 blades, 5 m/s", ["Blade angle", "Power (W)"], [["10°", "1.9"], ["20°", "2.4"], ["30°", "1.7"], ["40°", "0.9"]], cols) +
      tbl(10, 404, "Table 3 (Experiment 3): 3 blades, 20°", ["Wind speed (m/s)", "Power (W)"], [["3", "0.5"], ["4", "1.2"], ["5", "2.4"], ["6", "4.1"], ["7", "6.6"]], cols));
  },

  "science/s4c-boil.svg": () => svg(480, 610,
    plot({ x0: 80, y0: 320, w: 320, h: 270, xmin: 20, xmax: 100, xstep: 10, ymin: 0, ymax: 120, ystep: 10, title: "Figure 1: Vapor pressure", xlabel: "Temperature (°C)", ylabel: "Vapor pressure (kPa)",
      series: [
        { pts: [[20, 24.6], [40, 56], [50, 82], [60, 115]], marker: "triangle", label: "Acetone", dy: -4 },
        { pts: [[20, 5.9], [40, 18], [60, 47], [70, 72], [80, 108]], marker: "square", label: "Ethanol", dy: -4 },
        { pts: [[20, 2.3], [40, 7.4], [60, 20], [80, 47], [90, 70], [100, 101]], marker: "circle", label: "Water" }] }) +
    tbl(60, 398, "Table 1: Average atmospheric pressure", ["Altitude (m)", "Pressure (kPa)"], [["0 (sea level)", "101"], ["2,000", "79"], ["4,000", "62"], ["6,000", "47"], ["8,000", "36"]], [170, 170])),

  "science/s4d-mussels.svg": () => {
    const unit = (y) => text(230, y, "Algae concentration in thousand cells per mL", "middle", `font-size="12" fill="#444"`);
    return svg(460, 460,
      unit(16) + tbl(10, 40, "Table 1 (Study 1): 15°C", ["Mussels", "Start", "After 3 hours", "After 6 hours"], [["0", "80", "78", "76"], ["5", "80", "62", "48"], ["10", "80", "48", "29"], ["20", "80", "30", "11"]], [110, 90, 120, 120]) +
      tbl(10, 240, "Table 2 (Study 2): 10 mussels", ["Temperature", "Start", "After 6 hours"], [["5°C", "80", "58"], ["10°C", "80", "43"], ["15°C", "80", "29"], ["20°C", "80", "22"], ["25°C", "80", "40"]], [160, 120, 160]));
  },

  "reading/pr3-waggle.svg": () => {
    let b = plot({ x0: 80, y0: 270, w: 320, h: 210, xmin: 0, xmax: 3000, xstep: 500, ymin: 0, ymax: 4, ystep: 1, ygrid: 0.5,
      title: "Waggle run length and distance to food", xlabel: "Distance from hive to food (m)", ylabel: "Waggle run (seconds)",
      series: [{ pts: [[200, 0.4], [500, 0.75], [1000, 1.4], [2000, 2.6], [3000, 3.8]], marker: "circle" }] });
    b += text(240, 340, "Illustrative data", "middle", `font-size="11" fill="#555" font-style="italic"`);
    return svg(440, 355, b);
  },
};

// Bare names go in math/; others name their folder, e.g. "reading/pr-heat.svg".
for (const [name, draw] of Object.entries(figures)) {
  const file = new URL(name.includes("/") ? name : `math/${name}`, ROOT);
  mkdirSync(new URL(".", file), { recursive: true });
  writeFileSync(file, draw());
}
console.log(`wrote ${Object.keys(figures).length} figures`);
