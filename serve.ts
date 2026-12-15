// Tiny static server for Twinlight Atelier. Node 22.18+: node serve.ts
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".ts": "text/plain; charset=utf-8",
};
const root = new URL(".", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 8734);

createServer(async (req, res) => {
  const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
  const rel = normalize(url === "/" ? "index.html" : url.slice(1));
  if (rel.startsWith("..")) { res.writeHead(403).end("forbidden"); return; }
  try {
    const body = await readFile(join(root, rel));
    res.writeHead(200, { "content-type": TYPES[extname(rel)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
}).listen(port, () => console.log(`Twinlight Atelier at http://localhost:${port}`));
