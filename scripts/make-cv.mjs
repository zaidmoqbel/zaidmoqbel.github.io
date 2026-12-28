// Prints the résumé page to public/cv/Zaid-Moqbel-CV.pdf, so the CV always matches the site.
// Run: npm run cv   (builds the site first; needs Chromium once: npx playwright install chromium)
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");
const pdf = join(root, "public", "cv", "Zaid-Moqbel-CV.pdf");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };

if (!existsSync(join(out, "resume", "index.html"))) throw new Error("Build the site first: npm run build");

// A tiny static server for the built site, so fonts and styles load exactly as they do online.
const server = createServer((req, res) => {
  let file = normalize(join(out, decodeURIComponent(new URL(req.url, "http://x").pathname)));
  if (!file.startsWith(out)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/resume/`, { waitUntil: "networkidle" });
  await page.pdf({ path: pdf, preferCSSPageSize: true, tagged: true });
  const pages = (await import("node:fs")).readFileSync(pdf, "latin1").match(/\/Type\s*\/Page[^s]/g)?.length;
  console.log(`Saved ${pdf} (${pages} page${pages === 1 ? "" : "s"})`);
  if (pages !== 1) console.warn("The CV is longer than one page. Shorten the text in content.ts and run this again.");
} finally {
  await browser.close();
  server.close();
}
