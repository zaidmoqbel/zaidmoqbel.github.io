// Draws the wallpapers into public/wallpapers. Run: node scripts/make-wallpapers.mjs
import { writeFileSync } from "node:fs";

const W = 1920, H = 1080;
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const box = (x, y, w, h) => `M${x | 0} ${y | 0}h${w | 0}v${h | 0}h-${w | 0}z`;

const themes = {
  dark: {
    sky: ["#0a1530", "#14305a", "#2b5478"], stars: true, orb: "#f3ead2",
    layers: [["#1d3f63", "#214569", "#19395b"], ["#17335a", "#1b3a63", "#132c4f"], ["#112848", "#152f54", "#0e2240"], ["#0c1d38", "#102443", "#09182f"]],
    off: "#0a1a33", lit: ["#ffcf7d", "#f7b55a"], litRate: [0.16, 0.24, 0.3, 0.2], own: "#35e0cc",
    sea: ["#1a4468", "#0c2340"], foam: "#4d86a6", boat: "#e9eef5",
  },
  light: {
    sky: ["#a9d3de", "#d3e6e4", "#f3ead9"], stars: false, orb: "#fff8e6",
    layers: [["#dfd5c3", "#e6ddcd", "#d6cab5"], ["#e7dcc8", "#efe6d5", "#dccfb7"], ["#eee4d1", "#f6eddd", "#e2d5bd"], ["#e2d5bf", "#ebdfcb", "#d5c6ab"]],
    off: "#8c8673", lit: ["#8c8673", "#a39b85"], litRate: [0, 0, 0, 0], own: "#0a7468",
    sea: ["#7fbcc7", "#3f8f9f"], foam: "#d9eeee", boat: "#ffffff",
  },
};

function sky(t, r) {
  let s = `<defs><linearGradient id="s" x2="0" y2="1">${t.sky.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join("")}</linearGradient></defs><path fill="url(#s)" d="M0 0h${W}v${H}H0z"/>`;
  if (t.stars) {
    let d = "";
    for (let i = 0; i < 90; i++) d += box(r() * W, r() * 480, r() > 0.8 ? 3 : 2, 2);
    s += `<path fill="#cfe0f2" opacity=".7" d="${d}"/>`;
  }
  return s + `<circle cx="1560" cy="190" r="${t.stars ? 44 : 60}" fill="${t.orb}"/>`;
}

function amman(t) {
  const r = rng(962);
  let s = sky(t, r);
  const hill = [
    (x) => 590 - 90 * Math.sin(x / 330 + 0.4) - 24 * Math.sin(x / 120),
    (x) => 700 - 110 * Math.sin(x / 420 + 2.6) - 20 * Math.sin(x / 150),
    (x) => 815 - 90 * Math.sin(x / 380 + 4.9) - 18 * Math.sin(x / 110),
    (x) => 950 - 60 * Math.sin(x / 460 + 1.2),
  ];
  hill.forEach((f, li) => {
    const c = t.layers[li], size = 0.62 + li * 0.2;
    if (li === 1) {
      // What is left of the Temple of Hercules, on the Citadel hill.
      const x = 1330, y = f(1350) - 112;
      s += `<path fill="${c[1]}" d="${box(x, y, 13, 130)}${box(x + 42, y, 13, 130)}${box(x - 7, y - 15, 69, 16)}${box(x + 78, y + 72, 13, 60)}"/>`;
    }
    if (li === 2) {
      const x = 620, y = f(620) - 150;
      s += `<path fill="${c[1]}" d="${box(x, y, 16, 180)}${box(x - 6, y + 34, 28, 8)}M${x - 2} ${y}l10 -34l10 34z"/>`;
    }
    let base = `M0 ${H}`;
    for (let x = 0; x <= W; x += 40) base += `L${x} ${(f(x) + 14) | 0}`;
    s += `<path fill="${c[2]}" d="${base}L${W} ${H}z"/>`;
    const rows = [5, 5, 5, 4][li];
    for (let j = 0; j < rows; j++) {
      const shade = ["", "", ""], win = { off: "", a: "", b: "" };
      let x = -20 - r() * 40;
      while (x < W) {
        const w = (34 + r() * 46) * size, h = (30 + r() * 44) * size, y = f(x + w / 2) + j * 40 * size - h * 0.5;
        if (r() > 0.1) {
          const k = (r() * 3) | 0;
          shade[k] += box(x, y, w, h + 40 * size);
          if (r() > 0.72) shade[k] += box(x + w * 0.6, y - 9 * size, 10 * size, 9 * size);
          const ww = 5.5 * size, wh = 8 * size, gap = 13 * size;
          for (let wx = x + 7 * size; wx < x + w - ww - 3; wx += gap)
            for (let wy = y + 8 * size; wy < y + h - 4; wy += 17 * size) {
              if (r() < 0.25) continue;
              const on = r() < t.litRate[li];
              win[on ? (r() > 0.5 ? "a" : "b") : "off"] += box(wx, wy, ww, wh);
            }
        }
        x += w + (r() > 0.75 ? 10 * size : 1);
      }
      shade.forEach((d, k) => d && (s += `<path fill="${c[k]}" d="${d}"/>`));
      s += `<path fill="${t.off}" opacity="${t.stars ? 0.55 : 0.4}" d="${win.off}"/>`;
      if (win.a) s += `<path fill="${t.lit[0]}" d="${win.a}"/><path fill="${t.lit[1]}" d="${win.b}"/>`;
    }
  });
  // One window in the city is a different colour. Someone is still debugging.
  return s + `<path fill="${t.own}" d="${box(1175, 868, 13, 17)}"/>`;
}

function yalova(t) {
  const r = rng(77);
  let s = sky(t, r);
  const ridge = (y, a, p, c) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 40) d += `L${x} ${(y - a * Math.abs(Math.sin(x / 520 + p)) - 22 * Math.sin(x / 140 + p)) | 0}`;
    return `<path fill="${c}" d="${d}L${W} ${H}z"/>`;
  };
  s += ridge(640, 170, 0.5, t.layers[0][0]) + ridge(670, 100, 2.1, t.layers[1][0]);
  s += `<defs><linearGradient id="w" x2="0" y2="1"><stop stop-color="${t.sea[0]}"/><stop offset="1" stop-color="${t.sea[1]}"/></linearGradient></defs><path fill="url(#w)" d="M0 670h${W}v410H0z"/>`;
  let f = "";
  for (let i = 0; i < 150; i++) { const y = 680 + r() ** 1.6 * 390; f += box(r() * W, y, 20 + r() * 90 * ((y - 600) / 300), 2 + (y - 680) / 160); }
  s += `<path fill="${t.foam}" opacity=".45" d="${f}"/>`;
  // The ferry home.
  let p = "";
  for (let i = 0; i < 13; i++) p += box(1092 + i * 23, 706, 12, 10) + (i > 1 && i < 11 ? box(1092 + i * 23, 682, 12, 9) : "");
  return s + `<path fill="${t.boat}" d="M1050 728h380l-26 34H1082zM1080 700h320v28h-320zM1118 676h236v24h-236zM1190 656h70v20h-70z"/><path fill="${t.own}" d="M1280 634h26v42h-26z"/><path fill="${t.stars ? t.lit[0] : "#3f7f8d"}" d="${p}"/>`;
}

for (const [name, t] of Object.entries(themes))
  for (const [scene, draw] of Object.entries({ amman, yalova }))
    writeFileSync(
      new URL(`../public/wallpapers/${scene}-${name}.svg`, import.meta.url),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${draw(t)}</svg>`,
    );
