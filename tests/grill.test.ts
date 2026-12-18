import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planGrill, demoRequest } from "../src/core.ts";
import { pageHTML } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("demo ribeye medium-rare", () => {
  const r = planGrill(demoRequest());
  assert.equal(r.target_temp_c, 55);
  assert.equal(r.pull_temp_c, 51);
  assert.ok(r.minutes_per_side > 3 && r.minutes_per_side < 7, String(r.minutes_per_side));
  assert.ok(r.rest_min >= 5);
});

test("thicker cut takes longer", () => {
  const thin = planGrill({ ...demoRequest(), thickness_cm: 1.5 });
  const thick = planGrill({ ...demoRequest(), thickness_cm: 4.5 });
  assert.ok(thick.minutes_per_side > thin.minutes_per_side * 2);
});

test("hotter grill is faster", () => {
  const cool = planGrill({ ...demoRequest(), grill_temp_c: 180 });
  const hot = planGrill({ ...demoRequest(), grill_temp_c: 320 });
  assert.ok(hot.total_min < cool.total_min);
});

test("well done pulls at safety-minded temp", () => {
  const r = planGrill({ ...demoRequest(), doneness: "well" });
  assert.equal(r.target_temp_c, 71);
  assert.ok(r.pull_temp_c >= 67);
});

test("rejects bad input", () => {
  assert.throws(() => planGrill({ ...demoRequest(), doneness: "blue-ish" }));
  assert.throws(() => planGrill({ ...demoRequest(), thickness_cm: 0 }));
  assert.throws(() => planGrill({ ...demoRequest(), grill_temp_c: 60 }));
});

test("example file parses and plans", () => {
  const req = JSON.parse(readFileSync(new URL("../exemplo/grelha.json", import.meta.url), "utf8"));
  assert.ok(planGrill(req).total_min > 0);
});

test("trilingual page parity", () => {
  for (const lang of ['"en":{', '"pt":{', '"es":{']) assert.ok(pageHTML.includes(lang), lang);
  for (const key of ["title","subtitle","hero","results","try","tryhint","run","ok","err","limits","k1","k2","k3","k4"]) {
    const count = pageHTML.split('"' + key + '":"').length - 1;
    assert.equal(count, 3, key + " must exist in en/pt/es");
  }
  assert.ok(pageHTML.includes("localStorage") && pageHTML.includes("ara1917-lang"));
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("assets/demo.gif"), f);
  }
});

test("health endpoint", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  const res = await fetch("http://127.0.0.1:" + port + "/api/health");
  const body = await res.json() as { ok: boolean; agente: string; porta: number };
  assert.equal(body.ok, true);
  assert.equal(body.agente, "ara1917");
  assert.equal(body.porta, 19170);
  server.close();
});
