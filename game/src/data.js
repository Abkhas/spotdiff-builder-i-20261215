// THE PAPER SKY LEDGER — campaign data. Every count on the cover is
// computed here, never typed into the art: 30 festival fields, each with
// 14 changed details and 8 honest lookalikes, plus a 16-change finale.
export const FIELDS = 30;
export const PER_FIELD = 14;
export const FINALE_CHANGES = 16;
export const LOOKALIKES_PER_FIELD = 8;
export const TOTAL_CHANGES = FIELDS * PER_FIELD + FINALE_CHANGES; // 436
export const TOTAL_LOOKALIKES = FIELDS * LOOKALIKES_PER_FIELD; // 240

export const SKIES = [
  { name: "Meadow Dawn", top: "#7fd4f2", mid: "#cdeffd", hill: "#58b368", hill2: "#3e9455", sun: "#ffd94d" },
  { name: "Harbour Noon", top: "#4fb3e8", mid: "#bfe9fb", hill: "#2e8fb8", hill2: "#1f6f96", sun: "#fff3a6" },
  { name: "Snowfield", top: "#a8d8f0", mid: "#eef9ff", hill: "#ffffff", hill2: "#d7ecf7", sun: "#ffe9a8" },
  { name: "Desert Kites", top: "#ffb36b", mid: "#ffe3b3", hill: "#e8b25c", hill2: "#cf9438", sun: "#fff0b0" },
  { name: "Rooftop Dusk", top: "#7a6fd0", mid: "#f2b8c6", hill: "#5a4a7a", hill2: "#463a63", sun: "#ffb36b" },
  { name: "Rice Terrace", top: "#63c7d8", mid: "#d2f4e4", hill: "#7fc24d", hill2: "#5da336", sun: "#ffd94d" },
];

// 22 change classes. Each field draws 14 of them; the finale uses the
// last 8 plus 8 ledger-only classes, so a player who learns the classes
// still meets new lies at the end.
export const CLASSES = [
  "kite colour", "banner letter", "kite numeral", "tail bows",
  "sun rays", "cloud drift", "bird count", "roof colour",
  "tree fruit", "flag stripe", "balloon band", "string knot",
  "window lit", "chimney smoke", "flower row", "fence posts",
  "sail mark", "lantern glow", "shadow side", "ribbon curl",
  "ledger total", "cutter initial",
];

export const FIELD_NAMES = [
  "Meadow Dawn", "Harbour Noon", "Snowfield Fair", "Desert Kites",
  "Rooftop Dusk", "Rice Terrace", "Cliff Picnic", "Orchard Row",
  "Lighthouse Green", "Market Square", "Frozen Lake", "Canyon Rim",
  "Botanic Lawn", "Ferry Deck", "Hilltop Chapel", "Salt Flats",
  "Bamboo Clearing", "Castle Bailey", "Dune Camp", "Village Green",
  "Observatory Hill", "Pier End", "Tea Garden", "Windmill Field",
  "Canal Towpath", "Summit Meadow", "Beach Huts", "Forest Clearing",
  "Old Aerodrome", "Grand Finale Field",
];

// Priced decisions. Stake is chosen before the click; a miss burns the
// whole stake and hands Aunt Vela a free claim, so blind pressing loses.
export const STAKES = [
  { mult: 1, pay: 150, refund: false },
  { mult: 2, pay: 310, refund: false },
  { mult: 3, pay: 480, refund: true },
];
export const TOOLS = [
  { id: "gust", name: "GUST", cost: 50, blurb: "changed kites sway" },
  { id: "string", name: "STRING", cost: 70, blurb: "names the quadrant" },
  { id: "sunbreak", name: "SUNBREAK", cost: 140, blurb: "+20s, once a field" },
  { id: "anchor", name: "ANCHOR", cost: 140, blurb: "Vela frozen 30s" },
];
export const RIVAL = { name: "AUNT VELA", claimEvery: 18 };
export const SEAL = { bank: 900, carryMult: 2 };
export const FINALE_SUSPECTS = [
  { name: "VELA", price: 900 },
  { name: "TOMAS", price: 600 },
  { name: "THE GULL", price: 300 },
];
export const FINALE_REWARD = 2400;
