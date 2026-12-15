// Bright festival art. Both panels draw the SAME large, legible scene;
// the right panel flips the seeded details. Differences hide in plain
// sight (a banner letter, a kite numeral, one bird gone), never in
// clutter — the scene must read at thumbnail size.
import { SKIES } from "./data.js";

function kite(ctx, x, y, s, body, stripe, numeral, bows) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = "rgba(40,60,90,.55)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, s * 0.9);
  ctx.quadraticCurveTo(s * 0.5, s * 1.9, s * 0.1, s * 3.1); ctx.stroke();
  for (let i = 0; i < bows; i++) {
    const bx = Math.sin(i * 1.4) * s * 0.22, by = s * (1.25 + i * 0.42);
    ctx.fillStyle = i % 2 ? "#ff5d73" : "#ffd94d";
    ctx.beginPath();
    ctx.moveTo(bx, by); ctx.lineTo(bx - 7, by - 5); ctx.lineTo(bx - 7, by + 5);
    ctx.moveTo(bx, by); ctx.lineTo(bx + 7, by - 5); ctx.lineTo(bx + 7, by + 5);
    ctx.fill();
  }
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(0, -s); ctx.lineTo(s * 0.72, 0); ctx.lineTo(0, s); ctx.lineTo(-s * 0.72, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = stripe;
  ctx.beginPath();
  ctx.moveTo(0, -s); ctx.lineTo(s * 0.72, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s);
  ctx.moveTo(-s * 0.72, 0); ctx.lineTo(s * 0.72, 0); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = `900 ${s * 0.62}px system-ui`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(numeral, 0, s * 0.34);
  ctx.restore();
}

function cloud(ctx, x, y, s) {
  ctx.fillStyle = "rgba(255,255,255,.95)";
  for (const [dx, dy, r] of [[0, 0, 1], [-0.9, 0.18, 0.72], [0.9, 0.18, 0.78], [0.25, -0.32, 0.7]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s * 0.55, 0, 7); ctx.fill();
  }
}

export function drawPanel(ctx, px, py, w, h, sky, changed, found, rivalClaimed, label) {
  const X = (u) => px + u * w, Y = (v) => py + v * h;
  const grad = ctx.createLinearGradient(0, py, 0, py + h);
  grad.addColorStop(0, sky.top); grad.addColorStop(0.62, sky.mid); grad.addColorStop(1, sky.hill);
  ctx.fillStyle = grad; ctx.fillRect(px, py, w, h);
  const flip = (id) => changed.has(id);

  // sun with rays (ray count is a change)
  const rays = flip("sun") ? 8 : 12;
  ctx.save(); ctx.translate(X(0.88), Y(0.14));
  ctx.strokeStyle = sky.sun; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
    ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
  }
  ctx.fillStyle = sky.sun;
  ctx.beginPath(); ctx.arc(0, 0, 27, 0, 7); ctx.fill();
  ctx.restore();

  cloud(ctx, X(flip("cloud") ? 0.42 : 0.34), Y(0.13), 44);
  cloud(ctx, X(0.10), Y(0.22), 30);
  cloud(ctx, X(0.70), Y(0.30), 26);

  // birds: one vanishes
  ctx.strokeStyle = "#274b63"; ctx.lineWidth = 3; ctx.lineCap = "round";
  const birds = flip("birds") ? 3 : 4;
  for (let i = 0; i < birds; i++) {
    const bx = X(0.60 + i * 0.055), by = Y(0.10 + (i % 2) * 0.035);
    ctx.beginPath();
    ctx.moveTo(bx - 10, by); ctx.quadraticCurveTo(bx - 3, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 7, bx + 10, by); ctx.stroke();
  }

  // hills
  ctx.fillStyle = sky.hill2;
  ctx.beginPath(); ctx.ellipse(X(0.18), Y(1.04), w * 0.55, h * 0.34, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = sky.hill;
  ctx.beginPath(); ctx.ellipse(X(0.85), Y(1.06), w * 0.58, h * 0.36, 0, Math.PI, 0); ctx.fill();

  // lantern string down the left edge (glow colour flips)
  ctx.strokeStyle = "rgba(40,60,90,.5)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(0.08), Y(0.34));
  ctx.quadraticCurveTo(X(0.13), Y(0.52), X(0.08), Y(0.70)); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = flip("lanterns") && i === 2 ? "#7ee0c2" : "#ffb36b";
    ctx.beginPath(); ctx.ellipse(X(0.085 + Math.sin(i) * 0.012), Y(0.38 + i * 0.075), 9, 12, 0, 0, 7); ctx.fill();
  }

  kite(ctx, X(0.20), Y(0.30), 46, flip("kite-red") ? "#ff8a3d" : "#ff4757", "#ffd94d", "7", 4);
  kite(ctx, X(0.52), Y(0.20), 40, "#12b5a5", "#b8f1e8", flip("kite-teal") ? "9" : "3", flip("kite-teal") ? 3 : 5);
  kite(ctx, X(0.82), Y(0.34), 42, "#ffb020", flip("kite-gold") ? "#ff4757" : "#fff3a6", "5", 4);

  // banner between two poles: one letter changes
  ctx.strokeStyle = "#6b4a2f"; ctx.lineWidth = 5;
  for (const u of [0.30, 0.70]) {
    ctx.beginPath(); ctx.moveTo(X(u), Y(0.40)); ctx.lineTo(X(u), Y(0.62)); ctx.stroke();
  }
  ctx.fillStyle = "#fff8ea";
  ctx.beginPath(); ctx.roundRect(X(0.30), Y(0.415), w * 0.40, h * 0.085, 8); ctx.fill();
  ctx.strokeStyle = "#ff4757"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#274b63"; ctx.font = `900 ${h * 0.052}px system-ui`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(flip("banner") ? "SKY FESTIVAI" : "SKY FESTIVAL", X(0.50), Y(0.46));

  // balloon (band colour flips)
  ctx.save(); ctx.translate(X(0.68), Y(0.52));
  ctx.fillStyle = "#ff5d73";
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 32, 0, 0, 7); ctx.fill();
  ctx.fillStyle = flip("balloon") ? "#12b5a5" : "#ffd94d";
  ctx.fillRect(-26, -8, 52, 14);
  ctx.strokeStyle = "#6b4a2f"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, 28); ctx.lineTo(-8, 44);
  ctx.moveTo(12, 28); ctx.lineTo(8, 44); ctx.stroke();
  ctx.fillStyle = "#a9743f"; ctx.fillRect(-11, 44, 22, 15);
  ctx.restore();

  // cottage (roof + lit window flip)
  ctx.save(); ctx.translate(X(0.16), Y(0.78));
  ctx.fillStyle = "#fff4e0"; ctx.fillRect(-52, -6, 104, 62);
  ctx.fillStyle = flip("house") ? "#12b5a5" : "#e05252";
  ctx.beginPath(); ctx.moveTo(-62, -6); ctx.lineTo(0, -52); ctx.lineTo(62, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#8a5a33"; ctx.fillRect(28, -46, 16, 30);
  ctx.fillStyle = "rgba(255,255,255,.8)";
  ctx.beginPath(); ctx.arc(40, -58, 9, 0, 7); ctx.arc(50, -70, 12, 0, 7); ctx.fill();
  ctx.fillStyle = flip("house") ? "#ffe9a8" : "#bfe9fb";
  ctx.fillRect(-40, 12, 26, 26); ctx.fillRect(16, 12, 26, 26);
  ctx.fillStyle = "#6b4a2f"; ctx.fillRect(-11, 16, 22, 40);
  ctx.restore();

  // flag pole (stripe flips)
  ctx.save(); ctx.translate(X(0.50), Y(0.72));
  ctx.strokeStyle = "#5a4632"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(0, 58); ctx.stroke();
  ctx.fillStyle = "#ff4757"; ctx.fillRect(0, -66, 58, 20);
  ctx.fillStyle = flip("flag") ? "#12b5a5" : "#ffffff"; ctx.fillRect(0, -46, 58, 14);
  ctx.fillStyle = "#274b63"; ctx.fillRect(0, -32, 58, 14);
  ctx.restore();

  // apple tree (fruit count flips)
  ctx.save(); ctx.translate(X(0.84), Y(0.76));
  ctx.fillStyle = "#7a5230"; ctx.fillRect(-7, 6, 14, 52);
  ctx.fillStyle = "#2f9e5f";
  for (const [dx, dy, r] of [[0, -34, 46], [-36, -8, 34], [36, -8, 34]]) {
    ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#ff4757";
  const apples = flip("tree") ? 5 : 9;
  for (let i = 0; i < apples; i++) {
    const a = i * 2.4;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 34, -26 + Math.sin(a) * 28, 7, 0, 7); ctx.fill();
  }
  ctx.restore();

  // flower row + fence (counts flip)
  const flowers = flip("flowers") ? 6 : 9;
  for (let i = 0; i < flowers; i++) {
    const fx = X(0.22 + i * 0.03), fy = Y(0.90);
    ctx.strokeStyle = "#2f9e5f"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx, fy + 16); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.fillStyle = ["#ff5d73", "#ffd94d", "#c39bff"][i % 3];
    ctx.beginPath(); ctx.arc(fx, fy - 4, 7, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#c99a5e";
  const posts = flip("fence") ? 5 : 7;
  for (let i = 0; i < posts; i++) ctx.fillRect(X(0.52 + i * 0.035), Y(0.875), 8, 34);
  ctx.fillRect(X(0.515), Y(0.89), w * 0.235, 6);

  // found / rival markers: numbered rings, readable at a glance
  let n = 0;
  for (const id of found) { n += 1; ring(ctx, px, py, w, h, id, "#12b5a5", String(n)); }
  for (const id of rivalClaimed) ring(ctx, px, py, w, h, id, "#8a5cff", "V");

  ctx.fillStyle = "rgba(20,45,70,.82)";
  ctx.beginPath(); ctx.roundRect(px + 10, py + 10, 92, 30, 8); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "800 17px system-ui";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(label, px + 56, py + 26);
}

import { ANCHORS } from "./state.js";
function ring(ctx, px, py, w, h, id, colour, text) {
  const a = ANCHORS.find((t) => t.id === id);
  if (!a) return;
  const x = px + a.x * w, y = py + a.y * h;
  ctx.strokeStyle = colour; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x + 30, y - 30, 14, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "900 16px system-ui";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, x + 30, y - 29);
}
export { SKIES };
