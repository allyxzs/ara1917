import type { GrillResult } from "./core.ts";

export function graficoSvg(res: GrillResult): string {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360">\n';
  s += '<rect width="720" height="360" fill="#070b14"/>\n';
  s += '<text x="36" y="48" fill="#eef4fb" font-family="sans-serif" font-size="26" font-weight="700">ARA 1917 — Grilling and Fire Notebook</text>\n';
  res.chart.forEach((bar, i) => {
    const y = 92 + i * 62;
    const w = Math.max(8, Math.min(100, bar.value) * 4.6);
    s += '<text x="36" y="' + (y + 20) + '" fill="#a9bccd" font-family="sans-serif" font-size="16">' + bar.label + '</text>\n';
    s += '<rect x="36" y="' + (y + 28) + '" width="' + w.toFixed(0) + '" height="22" rx="11" fill="#facc15"/>\n';
    s += '<text x="' + (48 + w).toFixed(0) + '" y="' + (y + 45) + '" fill="#eef4fb" font-family="sans-serif" font-size="16" font-weight="700">' + bar.value.toFixed(0) + '</text>\n';
  });
  s += "</svg>\n";
  return s;
}
