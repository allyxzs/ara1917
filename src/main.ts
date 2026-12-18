import { readFileSync, writeFileSync } from "node:fs";
import { planGrill, demoRequest, type GrillRequest, type GrillResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printResult(res: GrillResult): void {
  console.log(res.headline);
  for (const r of res.rows) console.log(r.label.padEnd(14) + r.value.padEnd(32) + r.note);
  console.log("per side " + res.minutes_per_side.toFixed(1) + " min · total " + res.total_min.toFixed(1) +
    " min · pull " + res.pull_temp_c + " °C · target " + res.target_temp_c + " °C · rest " + res.rest_min.toFixed(0) + " min");
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1917 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1917 — Grilling and Fire Notebook (demo, 2026-12-18)");
    printResult(planGrill(demoRequest()));
  } else if (cmd === "grill") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1917 grill exemplo/grelha.json"); process.exit(2); }
    printResult(planGrill(JSON.parse(readFileSync(file, "utf8")) as GrillRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(planGrill(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1917 [demo|grill <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
