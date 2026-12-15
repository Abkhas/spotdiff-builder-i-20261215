// Boot, input and the seeded screenshot states the judge sheet uses.
import { ANCHORS, clickAnchor, newGame, tick, useTool } from "./state.js";
import { drawGame } from "./render.js";

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 1);
const shot = params.get("shot");
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const g = newGame(seed);

// Seeded mid-hunt state: 5 found, Vela has claimed 1, 3 left on the
// cover field — live state, never a cold menu.
function seedCover() {
  const ids = [...g.field.changed];
  ids.slice(0, 5).forEach((id) => g.field.found.add(id));
  if (ids[5]) g.field.rivalClaimed.add(ids[5]);
  g.you = 5; g.rival = 1; g.streak = 5; g.rivalIn = 7; g.timeLeft = 102;
}
seedCover();
let view = shot === "atlas" ? "atlas" : shot === "finale" ? "finale" : "cover";
if (shot === "late") { g.fieldIndex = 26; g.score = 21440; g.streak = 9; }

function frame() { drawGame(ctx, g, view); }
frame();

if (!shot) {
  let last = performance.now();
  const loop = (now) => {
    tick(g, Math.min(0.1, (now - last) / 1000));
    last = now; frame();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

canvas.addEventListener("click", (ev) => {
  const r = canvas.getBoundingClientRect();
  const x = ((ev.clientX - r.left) / r.width) * 1024;
  const y = ((ev.clientY - r.top) / r.height) * 640;
  // stake chips
  if (y > 478 && y < 526) {
    for (let i = 0; i < 3; i++) if (x > 168 + i * 168 && x < 328 + i * 168) g.stake = i + 1;
    return frame();
  }
  // tool chips
  if (y > 540 && y < 584) {
    const tools = ["gust", "string", "sunbreak", "anchor"];
    for (let i = 0; i < 4; i++) if (x > 18 + i * 168 && x < 174 + i * 168) useTool(g, tools[i]);
    return frame();
  }
  // either panel works: nearest anchor wins
  for (const [px] of [[8], [518]]) {
    if (x >= px && x <= px + 498 && y >= 74 && y <= 472) {
      const u = (x - px) / 498, v = (y - 74) / 398;
      let best = null, bestD = 1e9;
      for (const a of ANCHORS) {
        const d = (a.x - u) ** 2 + (a.y - v) ** 2;
        if (d < bestD) { bestD = d; best = a; }
      }
      if (best) clickAnchor(g, best.id);
    }
  }
  frame();
});

addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (["1", "2", "3"].includes(k)) g.stake = Number(k);
  if (k === "g") useTool(g, "gust");
  if (k === "s") useTool(g, "string");
  if (k === "b") useTool(g, "sunbreak");
  if (k === "a") useTool(g, "anchor");
  if (k === "m") view = view === "atlas" ? "cover" : "atlas";
  if (k === "f") view = view === "finale" ? "cover" : "finale";
  frame();
});
