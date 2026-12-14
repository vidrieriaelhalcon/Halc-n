#!/usr/bin/env node
/**
 * Corre todas las pruebas del sitio.
 *
 *   npm test
 *
 * Sale con código 1 si algo falla, para que se note antes de publicar.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const dir = __dirname;
const suites = fs.readdirSync(dir)
  .filter((f) => /^test-.*\.js$/.test(f))
  .sort();

let fallos = 0;
const resumen = [];

for (const s of suites) {
  try {
    const salida = execFileSync(process.execPath, [path.join(dir, s)], { encoding: "utf8" });
    const fallosSuite = (salida.match(/✗/g) || []).length;
    resumen.push({ s, estado: fallosSuite ? "FALLA" : "ok", fallosSuite });
    if (fallosSuite) fallos += fallosSuite;
    process.stdout.write(salida);
  } catch (e) {
    fallos++;
    resumen.push({ s, estado: "FALLA", fallosSuite: "?" });
    process.stdout.write((e.stdout || "") + (e.stderr || ""));
  }
}

console.log("\n════════════════════════════════════════");
resumen.forEach((r) => console.log(`  ${r.estado === "ok" ? "✓" : "✗"} ${r.s.padEnd(28)} ${r.estado}`));
console.log("════════════════════════════════════════");
console.log(fallos ? `❌ ${fallos} fallo(s) en total` : `✅ ${suites.length} suites en verde: el sitio está listo para publicar`);
process.exit(fallos ? 1 : 0);
