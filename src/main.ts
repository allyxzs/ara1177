// main.ts — CLI of ARA 1177 Neurodiversity Diary.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, demoSummary, DiaryError, type Summary } from "./diario.ts";
import { chartSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
export { VERSAO };
const TITLES: Record<string, string> = {
  en: "ARA 1177 — Neurodiversity Diary (demo, 2026-12-17)",
  pt: "ARA 1177 — Diário de Neurodiversidade (demo, 2026-12-17)",
  es: "ARA 1177 — Diario de Neurodiversidad (demo, 2026-12-17)",
};
function show(s: Summary, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const it of s.items) console.log(`- ${it.name} mood ${it.value.toFixed(1)}  ${it.detail}`);
  console.log(`wellbeing ${s.score}/100 (${s.level}) · avg mood ${s.averages.mood} · avg sleep ${s.averages.sleep}h · trend ${s.trend >= 0 ? "+" : ""}${s.trend} · tags ${s.topTags.join(", ")} · best ${s.bestDay} hardest ${s.hardestDay}`);
  console.log("Note: it does not diagnose; it only reflects what you record.");
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const li = rest.indexOf("--lang");
  const lang = li >= 0 ? rest[li + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") console.log(`ara1177 ${VERSAO}`);
    else if (cmd === undefined || cmd === "demo") show(demoSummary(), lang);
    else if (cmd === "diary" || cmd === "diario") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new DiaryError("usage: ara1177 diary exemplo/diario.json");
      show(analyze(JSON.parse(readFileSync(file, "utf-8"))), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, chartSvg()); console.log(`wrote ${file}`); }
      else process.stdout.write(chartSvg());
    } else if (cmd === "serve") servir(PORTA_PADRAO);
    else {
      console.error("commands: demo | diary <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
