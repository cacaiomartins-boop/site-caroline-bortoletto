// Pré-renderização: coloca o conteúdo da página e os dados estruturados no dist/index.html,
// para robôs de busca e de IA que não executam JavaScript. No navegador o React assume o lugar.
import { readFile, writeFile, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const ssrDir = path.join(raiz, "dist-ssr");
const { render, jsonLd } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const arquivo = path.join(raiz, "dist", "index.html");
let pagina = (await readFile(arquivo, "utf8")).replaceAll("\r\n", "\n");
if (!pagina.includes('<div id="root"></div>')) throw new Error("Marcador do #root não encontrado em dist/index.html");

// o React devolve os <link rel="preload"> das imagens no começo do HTML: eles vão para o <head>
let html = render();
const preloads = html.match(/^(<link rel="preload"[^>]*>)+/)?.[0] ?? "";
html = html.slice(preloads.length);
const dados = JSON.stringify(jsonLd()).replaceAll("<", "\\u003c");
pagina = pagina
  .replace("</head>", () => `${preloads}<script type="application/ld+json">${dados}</script>\n  </head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

// trava de segurança: o script inline precisa bater com o hash liberado na CSP do vercel.json
const boot = pagina.match(/<script>([\s\S]*?)<\/script>/)[1];
const hash = `sha256-${createHash("sha256").update(boot).digest("base64")}`;
if (!(await readFile(path.join(raiz, "vercel.json"), "utf8")).includes(hash)) {
  throw new Error(`Atualize o hash da CSP no vercel.json para '${hash}'`);
}

await writeFile(arquivo, pagina);
await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizado: ${html.length} caracteres de HTML em dist/index.html`);
