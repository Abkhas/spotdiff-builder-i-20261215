// Cover-first layout: giant twin panels, one headline decision, priced
// stake chips and tools in a single bottom strip. No chrome competing
// with the hunt — the difference count, the rival clock and the loss
// are readable in two seconds at thumbnail size.
import { FIELD_NAMES, FINALE_REWARD, FINALE_SUSPECTS, SEAL, SKIES, STAKES, TOOLS, TOTAL_CHANGES, TOTAL_LOOKALIKES, CLASSES, FIELDS } from "./data.js";
import { drawPanel } from "./art.js";
import { leftCount } from "./state.js";

const INK = "#17324a", PAPER = "#fff8ea", RED = "#ff4757", TEAL = "#0e9c8c", GOLD = "#ffb020";

function chip(ctx, x, y, w, h, fill, text, size = 19, colour = "#fff") {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.fillStyle = colour; ctx.font = `900 ${size}px system-ui`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}
function text(ctx, s, x, y, size, colour = INK, align = "left", weight = 800) {
  ctx.fillStyle = colour; ctx.font = `${weight} ${size}px system-ui`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}

export function drawGame(ctx, g, view = "cover") {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  if (view === "atlas") return drawAtlas(ctx, g);
  if (view === "finale") return drawFinale(ctx, g);
  const sky = SKIES[0]; // cover field is Meadow-bright; atlas shows all 6 skies
  const left = leftCount(g);
  const foundN = g.field.found.size;

  // headline bar: field, race, clock, score
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 66);
  text(ctx, `FIELD ${g.fieldIndex + 1}/${FIELDS} · ${FIELD_NAMES[g.fieldIndex].toUpperCase()}`, 18, 34, 25, "#fff");
  chip(ctx, 470, 12, 196, 42, TEAL, `YOU ${g.you} — VELA ${g.rival}`, 22);
  chip(ctx, 676, 12, 118, 42, RED, `${left} LEFT`, 24);
  text(ctx, `VELA IN ${Math.ceil(g.rivalIn)}s · ${g.score.toLocaleString()}`, 1006, 34, 21, GOLD, "right", 900);

  // twin panels fill the frame
  const py = 74, ph = 398, pw = 498;
  drawPanel(ctx, 8, py, pw, ph, sky, new Set(), g.field.found, g.field.rivalClaimed, "MORNING");
  drawPanel(ctx, 518, py, pw, ph, sky, g.field.changed, g.field.found, g.field.rivalClaimed, "EVENING");
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.strokeRect(8, py, pw, ph); ctx.strokeRect(518, py, pw, ph);

  // stake decision strip: the priced choice + the loss, one line
  text(ctx, "STAKE FIRST:", 18, 502, 21, INK, "left", 900);
  STAKES.forEach((s, i) => {
    const active = g.stake === i + 1;
    chip(ctx, 168 + i * 168, 478, 160, 48, active ? RED : "#d8e6f0",
      `${s.mult}x  +${s.pay}${s.refund ? " REFUND" : ""}`, 18, active ? "#fff" : INK);
  });
  text(ctx, "MISS BURNS STAKE,", 1006, 490, 19, RED, "right", 900);
  text(ctx, "VELA CLAIMS FREE", 1006, 514, 19, RED, "right", 900);

  // tools + ledger strip
  TOOLS.forEach((t, i) => {
    chip(ctx, 18 + i * 168, 540, 156, 44, "#eaf4fb", `${t.name} -${t.cost}`, 19, INK);
  });
  text(ctx, `${foundN + g.field.rivalClaimed.size}/${g.field.changed.size} FOUND · STREAK x${g.streak} · ${Math.floor(g.timeLeft / 60)}:${String(Math.floor(g.timeLeft % 60)).padStart(2, "0")}`,
    1006, 562, 20, INK, "right", 900);
  text(ctx, `${TOTAL_CHANGES} CHANGED DETAILS vs ${TOTAL_LOOKALIKES} LOOKALIKES · ${CLASSES.length} CLASSES · 6 SKIES · CLICK EITHER PANEL`,
    512, 612, 19, "#5a738c", "center", 800);
}

function drawAtlas(ctx, g) {
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, "THE PAPER SKY LEDGER — 30 FIELDS, 6 SKIES", 512, 44, 32, "#fff", "center", 900);
  text(ctx, `${TOTAL_CHANGES} changed details · ${TOTAL_LOOKALIKES} honest lookalikes · ${CLASSES.length} change classes`,
    512, 84, 21, GOLD, "center");
  for (let i = 0; i < FIELDS; i++) {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 28 + col * 164, y = 112 + row * 72;
    const sky = SKIES[i % SKIES.length];
    ctx.fillStyle = sky.top;
    ctx.beginPath(); ctx.roundRect(x, y, 150, 58, 10); ctx.fill();
    ctx.fillStyle = sky.hill; ctx.fillRect(x, y + 40, 150, 18);
    text(ctx, `${i + 1}. ${FIELD_NAMES[i]}`, x + 75, y + 24, 13, INK, "center", 900);
    text(ctx, i < g.fieldIndex ? "CLEARED" : i === g.fieldIndex ? "NOW" : "14 LIES", x + 75, y + 46, 13, "#fff", "center", 900);
  }
  // seal decision: bank or carry
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.roundRect(112, 492, 800, 118, 16); ctx.fill();
  text(ctx, "THE SEAL — BANK IT OR CARRY IT?", 512, 522, 26, INK, "center", 900);
  chip(ctx, 172, 546, 300, 50, TEAL, `BANK +${SEAL.bank} NOW`, 22);
  chip(ctx, 552, 546, 300, 50, RED, `CARRY x${SEAL.carryMult} = ${SEAL.bank * SEAL.carryMult} OR LOSE ${SEAL.bank}`, 18);
}

function drawFinale(ctx, g) {
  const sky = SKIES[4];
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = INK; ctx.fillRect(0, 0, 1024, 66);
  text(ctx, "FINALE — NAME THE STRING-CUTTER", 18, 34, 28, "#fff", "left", 900);
  chip(ctx, 760, 12, 246, 42, RED, `RIGHT +${FINALE_REWARD.toLocaleString()}`, 22);
  drawPanel(ctx, 8, 74, 498, 360, sky, new Set(), g.field.found, g.field.rivalClaimed, "LEDGER A");
  drawPanel(ctx, 518, 74, 498, 360, sky, g.field.changed, g.field.found, g.field.rivalClaimed, "LEDGER B");
  text(ctx, "16 ledger lies: total 4,740 -> 4,470 · banner FESTIVAL -> FESTIVAI · cutter initial V",
    512, 462, 21, INK, "center", 900);
  FINALE_SUSPECTS.forEach((s, i) => {
    chip(ctx, 62 + i * 320, 496, 290, 62, i === 0 ? RED : "#d8e6f0",
      `ACCUSE ${s.name}  -${s.price}`, 23, i === 0 ? "#fff" : INK);
  });
  text(ctx, "WRONG ACCUSATION: THE CUTTER WALKS AND THE SEAL BURNS", 512, 596, 20, RED, "center", 900);
}
