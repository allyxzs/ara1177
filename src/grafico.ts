// grafico.ts — mood bars per day, deterministic byte-for-byte.
import { demoSummary } from "./diario.ts";
export function chartSvg(): string {
  const s = demoSummary();
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 480" role="img" aria-label="Mood by day">\n`;
  out += `<rect width="880" height="480" fill="#2b1218"/><text x="40" y="46" font-family="monospace" font-size="24" font-weight="700" fill="#fff1f2">ARA 1177 — Mood by day (0-10)</text>\n`;
  s.items.forEach((it, i) => {
    const y = 86 + i * 62; const w = (it.value / 10) * 430;
    out += `<text x="40" y="${y + 22}" font-family="monospace" font-size="16" fill="#ffd9de">${it.name}</text>`;
    out += `<rect x="220" y="${y}" width="${w.toFixed(1)}" height="34" rx="12" fill="#fb7185"/>`;
    out += `<text x="${(232 + w).toFixed(1)}" y="${y + 22}" font-family="monospace" font-size="16" font-weight="700" fill="#ffffff">${it.value.toFixed(1)} ${it.detail}</text>\n`;
  });
  return out + "</svg>\n";
}
