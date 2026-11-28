// Hand-drawn SVG charts for Japan in Figures. No library, no network:
// every chart is a string of SVG built from the data in data.js.

const INK = "#1c2440";
const RED = "#bf3f2b";
const BLUE = "#2e5fa3";
const TEAL = "#0f766e";
const SAND = "#e8ddc8";
const GRID = "#d9d2bd";

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

// Line chart with a filled area under the line and labelled end points.
// points: [{x: label, y: number}], yLabel formats the axis values.
export function lineChart(points, { width = 640, height = 260, yLabel = (v) => v, color = RED } = {}) {
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const ys = points.map((p) => p.y);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const span = hi - lo || 1;
  const yMin = lo - span * 0.12, yMax = hi + span * 0.12;
  const x = (i) => padL + ((width - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((height - padT - padB) * (yMax - v)) / (yMax - yMin);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(yMin).toFixed(1)} L${x(0).toFixed(1)},${y(yMin).toFixed(1)} Z`;
  const gridVals = [0, 1, 2, 3, 4].map((k) => yMin + ((yMax - yMin) * k) / 4);
  const grid = gridVals.map((v) =>
    `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${width - padR}" y2="${y(v).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>` +
    `<text x="${padL - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b6a5e">${yLabel(v)}</text>`).join("");
  const dots = points.map((p, i) => {
    const show = i === 0 || i === points.length - 1 || i % 5 === 0;
    return show ? `<circle cx="${x(i).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="3.2" fill="${color}"/>` : "";
  }).join("");
  const labels = points.map((p, i) => {
    const show = i === 0 || i === points.length - 1 || i % 5 === 0;
    return show ? `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b6a5e">${p.x}</text>` : "";
  }).join("");
  const ends = `<text x="${x(0).toFixed(1)}" y="${(y(points[0].y) - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${yLabel(points[0].y)}</text>` +
    `<text x="${x(points.length - 1).toFixed(1)}" y="${(y(points[points.length - 1].y) - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${yLabel(points[points.length - 1].y)}</text>`;
  return `${svgOpen(width, height, "line chart")}${grid}<path d="${area}" fill="${color}" opacity="0.12"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.5"/>${dots}${labels}${ends}</svg>`;
}

// Vertical bars. items: [{label, value}], valueLabel formats the top labels.
export function barChart(items, { width = 640, height = 260, valueLabel = (v) => v, color = BLUE } = {}) {
  const padL = 8, padR = 8, padT = 22, padB = 28;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const slot = (width - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  const bars = items.map((it, i) => {
    const h = ((height - padT - padB) * it.value) / max;
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(height - padB - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${it.color || color}"/>` +
      `<text x="${cx.toFixed(1)}" y="${(height - padB - h - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${valueLabel(it.value)}</text>` +
      `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b6a5e">${it.label}</text>`;
  }).join("");
  return `${svgOpen(width, height, "bar chart")}${bars}</svg>`;
}

// Horizontal bars with the value at the end of each bar. Good for rankings.
export function hbarChart(items, { width = 640, rowH = 34, valueLabel = (v) => v, color = RED } = {}) {
  const height = items.length * rowH + 8;
  const padL = 150, padR = 64;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const rows = items.map((it, i) => {
    const y = 8 + i * rowH;
    const w = ((width - padL - padR) * it.value) / max;
    return `<text x="${padL - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${it.label}</text>` +
      `<rect x="${padL}" y="${y + 4}" width="${Math.max(2, w).toFixed(1)}" height="18" rx="3" fill="${it.color || color}"/>` +
      `<text x="${(padL + Math.max(2, w) + 6).toFixed(1)}" y="${y + 18}" font-size="12" font-weight="700" fill="${INK}">${valueLabel(it.value)}</text>`;
  }).join("");
  return `${svgOpen(width, height, "horizontal bar chart")}${rows}</svg>`;
}

// Donut with a centre label. segments: [{label, value, color}].
export function donut(segments, { size = 240, centreTop = "", centreBottom = "" } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 30;
  const total = segments.reduce((s, g) => s + g.value, 0) || 1;
  let a0 = -Math.PI / 2;
  const arcs = segments.map((g) => {
    const a1 = a0 + (g.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    const d = `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${g.color}"/>`;
  }).join("");
  return `${svgOpen(size, size, "donut chart")}${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="${INK}">${centreTop}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#6b6a5e">${centreBottom}</text></svg>`;
}

// Grouped bars: two series side by side per category (Japan vs OECD average).
export function groupedBars(groups, { width = 640, height = 280, valueLabel = (v) => v } = {}) {
  const padL = 8, padR = 8, padT = 22, padB = 28;
  const max = Math.max(...groups.flatMap((g) => [g.a, g.b])) || 1;
  const slot = (width - padL - padR) / groups.length;
  const bw = Math.min(44, slot * 0.30);
  const bars = groups.map((g, i) => {
    const cx = padL + slot * i + slot / 2;
    const ha = ((height - padT - padB) * g.a) / max;
    const hb = ((height - padT - padB) * g.b) / max;
    return `<rect x="${(cx - bw - 3).toFixed(1)}" y="${(height - padB - ha).toFixed(1)}" width="${bw.toFixed(1)}" height="${ha.toFixed(1)}" rx="3" fill="${RED}"/>` +
      `<rect x="${(cx + 3).toFixed(1)}" y="${(height - padB - hb).toFixed(1)}" width="${bw.toFixed(1)}" height="${hb.toFixed(1)}" rx="3" fill="${SAND}" stroke="#b9ad8d"/>` +
      `<text x="${(cx - bw / 2 - 3).toFixed(1)}" y="${(height - padB - ha - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${valueLabel(g.a)}</text>` +
      `<text x="${(cx + bw / 2 + 3).toFixed(1)}" y="${(height - padB - hb - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#6b6a5e">${valueLabel(g.b)}</text>` +
      `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b6a5e">${g.label}</text>`;
  }).join("");
  return `${svgOpen(width, height, "grouped bar chart")}${bars}</svg>`;
}
