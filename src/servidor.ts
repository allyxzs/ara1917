import { createServer } from "node:http";
import { planGrill, demoRequest, type GrillRequest } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORT = 19170;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/" && req.method === "GET") return send(200, "text/html; charset=utf-8", pageHTML);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1917", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(planGrill(demoRequest())));
    if (req.url === "/api/grill") {
      if (req.method !== "POST") return send(405, "application/json", JSON.stringify({ error: "POST only" }));
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body) as GrillRequest;
          send(200, "application/json", JSON.stringify(planGrill(parsed)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e instanceof Error ? e.message : e) }));
        }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1917 Grilling and Fire Notebook at http://127.0.0.1:" + PORT);
  });
}
