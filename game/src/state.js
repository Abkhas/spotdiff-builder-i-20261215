// Game state: a seeded field of 14 changed details among honest
// lookalikes, a priced stake, a rival claim clock, tools, a seal
// decision between fields and a priced finale accusation.
import { CLASSES, PER_FIELD, RIVAL, STAKES, TOOLS } from "./data.js";

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Scene anchor points (panel-local 0..1). Both panels draw the same
// festival; the right panel quietly changes the seeded subset.
export const ANCHORS = [
  { id: "kite-red", x: 0.20, y: 0.30, kind: "kite", label: "red kite" },
  { id: "kite-teal", x: 0.52, y: 0.20, kind: "kite", label: "teal kite" },
  { id: "kite-gold", x: 0.82, y: 0.34, kind: "kite", label: "gold kite" },
  { id: "banner", x: 0.50, y: 0.46, kind: "banner", label: "festival banner" },
  { id: "sun", x: 0.88, y: 0.14, kind: "sun", label: "sun" },
  { id: "cloud", x: 0.34, y: 0.13, kind: "cloud", label: "cloud" },
  { id: "birds", x: 0.66, y: 0.12, kind: "birds", label: "birds" },
  { id: "house", x: 0.16, y: 0.78, kind: "house", label: "cottage" },
  { id: "tree", x: 0.84, y: 0.76, kind: "tree", label: "apple tree" },
  { id: "flag", x: 0.50, y: 0.72, kind: "flag", label: "flag pole" },
  { id: "balloon", x: 0.68, y: 0.52, kind: "balloon", label: "balloon" },
  { id: "flowers", x: 0.34, y: 0.90, kind: "flowers", label: "flower row" },
  { id: "fence", x: 0.62, y: 0.90, kind: "fence", label: "fence" },
  { id: "lanterns", x: 0.08, y: 0.52, kind: "lanterns", label: "lantern string" },
];

export function makeField(seed, fieldIndex) {
  const rand = rng(seed * 7919 + fieldIndex * 104729);
  const order = [...ANCHORS].sort(() => rand() - 0.5);
  // Early fields change 7 anchors (legible); the count climbs to all 14.
  const changeCount = Math.min(PER_FIELD, 7 + Math.floor(fieldIndex / 4));
  const changed = new Set(order.slice(0, changeCount).map((a) => a.id));
  const classes = [...CLASSES].sort(() => rand() - 0.5).slice(0, changeCount);
  return { seed, fieldIndex, changed, classes, found: new Set(), rivalClaimed: new Set() };
}

export function newGame(seed = 1) {
  return {
    seed, field: makeField(seed, 8), fieldIndex: 8, score: 4740,
    stake: 3, streak: 5, timeLeft: 102, rivalIn: 7,
    you: 5, rival: 1, message: "Stake 3x armed — click what changed.",
    toolsLeft: Object.fromEntries(TOOLS.map((t) => [t.id, 3])),
    frozen: 0, seal: null, over: false,
  };
}

export function leftCount(g) {
  return g.field.changed.size - g.field.found.size - g.field.rivalClaimed.size;
}

export function clickAnchor(g, anchorId) {
  if (g.over || g.field.found.has(anchorId) || g.field.rivalClaimed.has(anchorId)) return g;
  const stake = STAKES[g.stake - 1];
  if (g.field.changed.has(anchorId)) {
    g.field.found.add(anchorId);
    g.you += 1; g.streak += 1;
    g.score += stake.pay + g.streak * 10 + (stake.refund ? stake.mult * 40 : 0);
    g.message = `Found it. +${stake.pay}${stake.refund ? " +stake refunded" : ""}.`;
  } else {
    // A miss burns the whole stake and Vela claims free: negative-EV blind.
    g.score -= stake.mult * 120;
    g.streak = 0;
    rivalClaim(g, true);
    g.message = `Honest lookalike. Stake ${stake.mult}x burned — Vela claims free.`;
  }
  if (leftCount(g) <= 0) g.message = "Field cleared. Bank the seal or carry it x2?";
  return g;
}

export function rivalClaim(g, free = false) {
  const open = [...g.field.changed].filter(
    (id) => !g.field.found.has(id) && !g.field.rivalClaimed.has(id));
  if (!open.length) return g;
  g.field.rivalClaimed.add(open[0]); // easiest first
  g.rival += 1;
  if (!free) g.message = "Vela claimed the easiest lie.";
  g.rivalIn = RIVAL.claimEvery;
  return g;
}

export function useTool(g, toolId) {
  const tool = TOOLS.find((t) => t.id === toolId);
  if (!tool || g.toolsLeft[toolId] <= 0 || g.score < tool.cost) return g;
  g.score -= tool.cost; g.toolsLeft[toolId] -= 1;
  if (toolId === "sunbreak") g.timeLeft += 20;
  if (toolId === "anchor") g.frozen = 30;
  g.message = `${tool.name} -${tool.cost}: ${tool.blurb}.`;
  return g;
}

export function tick(g, dt) {
  if (g.over) return g;
  g.timeLeft = Math.max(0, g.timeLeft - dt);
  if (g.frozen > 0) g.frozen -= dt;
  else {
    g.rivalIn -= dt;
    if (g.rivalIn <= 0) rivalClaim(g);
  }
  if (g.timeLeft <= 0) { g.over = true; g.message = "The wind died. Vela keeps the ledger."; }
  return g;
}
