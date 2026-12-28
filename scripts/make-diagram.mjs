// Draws how Command Horizon works, wide for desktop and tall for phones.
// Run: node scripts/make-diagram.mjs   (writes public/projects/command-horizon*.svg)
import { writeFileSync } from "node:fs";

const c = { bg: "#0b1a33", box: "#11233f", line: "#2c4871", text: "#eaf0f8", muted: "#abbcd4", teal: "#35e0cc", amber: "#ffc76b" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function box(x, y, w, h, title, lines = [], accent) {
  const top = y + h / 2 - (lines.length * 28) / 2 + (lines.length ? -4 : 9);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c.box}" stroke="${accent ?? c.line}" stroke-width="${accent ? 3 : 2}"/>`
    + `<text x="${x + w / 2}" y="${top}" fill="${accent ?? c.text}" font-size="26" font-weight="600" text-anchor="middle">${esc(title)}</text>`
    + lines.map((l, i) => `<text x="${x + w / 2}" y="${top + 34 + i * 28}" fill="${c.muted}" font-size="20" text-anchor="middle">${esc(l)}</text>`).join("");
}
const arrow = (pts) => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${c.muted}" stroke-width="2.5" marker-end="url(#a)"/>`;
const label = (x, y, s, anchor = "middle") => `<text x="${x}" y="${y}" fill="${c.muted}" font-size="20" text-anchor="${anchor}">${esc(s)}</text>`;

const parts = {
  activity: ["Your activity", ["Key presses, counted", "Mouse and idle time", "Window switching"]],
  score: ["Focus score", ["Worked out from", "those signals"]],
  deep: ["Deep Work mode", ["Turns on by itself", "or by hand"]],
  notif: ["A notification", ["Read from Windows"]],
  decide: ["Important?", ["Your rules decide"]],
  yes: ["Yes: show it now", []],
  no: ["No: hold it", ["Replayed when", "Deep Work ends"]],
  strip: "Also in the dashboard: Gmail, GitHub and Jira widgets, with tokens kept in Windows PasswordVault.",
};

function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="'Segoe UI', system-ui, -apple-system, sans-serif">`
    + `<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c.muted}"/></marker></defs>`
    + `<rect width="${w}" height="${h}" rx="14" fill="${c.bg}"/>${body}</svg>`;
}

const wide = svg(1200, 720, [
  box(40, 40, 330, 190, ...parts.activity),
  box(445, 40, 310, 190, ...parts.score),
  box(830, 40, 330, 190, ...parts.deep, c.teal),
  arrow([[370, 135], [440, 135]]),
  arrow([[755, 135], [825, 135]]),
  arrow([[995, 230], [995, 284], [600, 284], [600, 325]]),
  label(797, 274, "Checks run only in Deep Work"),
  box(40, 330, 330, 150, ...parts.notif),
  box(445, 330, 310, 150, ...parts.decide),
  box(830, 300, 330, 120, ...parts.yes, c.teal),
  box(830, 450, 330, 150, ...parts.no, c.amber),
  arrow([[370, 405], [440, 405]]),
  arrow([[755, 380], [825, 360]]),
  arrow([[755, 430], [825, 515]]),
  `<rect x="40" y="635" width="1120" height="56" rx="10" fill="none" stroke="${c.line}" stroke-width="2" stroke-dasharray="6 6"/>`,
  label(600, 670, parts.strip),
].join(""));

const tall = svg(600, 1600, [
  box(40, 40, 520, 190, ...parts.activity),
  arrow([[300, 230], [300, 285]]),
  box(40, 290, 520, 150, ...parts.score),
  arrow([[300, 440], [300, 495]]),
  box(40, 500, 520, 150, ...parts.deep, c.teal),
  arrow([[300, 650], [300, 755]]),
  label(318, 710, "Checks run only", "start"),
  label(318, 736, "in Deep Work", "start"),
  box(40, 760, 520, 150, ...parts.notif),
  arrow([[300, 910], [300, 965]]),
  box(40, 970, 520, 150, ...parts.decide),
  arrow([[220, 1120], [170, 1195]]),
  arrow([[380, 1120], [430, 1195]]),
  box(40, 1200, 250, 150, "Yes:", ["show it now"], c.teal),
  box(310, 1200, 250, 190, ...parts.no, c.amber),
  `<rect x="40" y="1430" width="520" height="130" rx="10" fill="none" stroke="${c.line}" stroke-width="2" stroke-dasharray="6 6"/>`,
  label(300, 1474, "Also in the dashboard: Gmail, GitHub"),
  label(300, 1502, "and Jira widgets, with tokens kept"),
  label(300, 1530, "in Windows PasswordVault."),
].join(""));

const dir = new URL("../public/projects/", import.meta.url);
writeFileSync(new URL("command-horizon.svg", dir), wide);
writeFileSync(new URL("command-horizon-tall.svg", dir), tall);
console.log("Wrote public/projects/command-horizon.svg and command-horizon-tall.svg");
