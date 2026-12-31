// Channel art, drawn with the film kit (flatkit.js, actkit.js, looks-4.js from butwhatif-films). Each function fills the page's canvas.
'use strict';
const C = { night: '#141b36', night2: '#2a2f66', gold: '#ffcf3f', white: '#fffdf6', ink: '#17102b', red: '#e0342f' };
const size = (w, h) => { cv.width = w; cv.height = h; PUSH = FLAT(); };
const rand = (s) => rnd(s);

function glowAt(x, y, r, rgb, a) { const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function night(w, h) { const g = X.createLinearGradient(0, 0, 0, h); g.addColorStop(0, C.night); g.addColorStop(1, C.night2); X.fillStyle = g; X.fillRect(0, 0, w, h); }
function skyline(w, base, h) { const r = rand(77); X.save(); X.filter = 'blur(5px)';
  for (let x = -40; x < w + 40;) { const bw = 90 + r() * 110, bh = 90 + r() * h; X.fillStyle = '#0d1228'; X.fillRect(x, base - bh, bw, bh + 600);
    for (let wy = base - bh + 22; wy < base + 260; wy += 34) for (let wx = x + 16; wx < x + bw - 20; wx += 30) if (r() < 0.28) { X.fillStyle = `rgba(255,205,90,${0.35 + r() * 0.5})`; X.fillRect(wx, wy, 11, 15); }
    x += bw + 6; }
  X.restore(); }
function bokeh(w, h, n, seed) { const r = rand(seed); for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, q = 8 + r() * 30; glowAt(x, y, q, '255,200,80', 0.18 + r() * 0.35); } }
function words(text, x, y, px, fill, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.font = `900 ${px}px ${FONT}`; X.textAlign = 'left'; X.textBaseline = 'alphabetic'; X.lineJoin = 'round';
  X.strokeStyle = C.ink; X.lineWidth = px * 0.2; X.strokeText(text, 0, px * 0.055); X.strokeText(text, 0, 0); X.fillStyle = fill; X.fillText(text, 0, 0); const w = X.measureText(text).width; X.restore(); return w; }
const widthOf = (text, px) => { X.font = `900 ${px}px ${FONT}`; return X.measureText(text).width; };
// the logo: "But" small on top, "What If?" large under it; x is the left edge, y the baseline of the large line
function logo(x, y, px) { words('But', x + px * 0.06, y - px * 0.86, px * 0.62, C.white, -0.05); words('What If', x, y, px, C.gold);
  words('?', x + widthOf('What If', px) + px * 0.1, y - px * 0.03, px * 1.2, C.white, 0.14); }
const logoWidth = (px) => widthOf('What If', px) + px * 0.1 + widthOf('?', px * 1.2);
const hero = (x, y, k, pose) => A(X, 'you', x, y, k, pose, 0, { noShadow: true });
// head and shoulders, centred on (x, y) = middle of the head, at k
const HEADY = KID.shoeH + KID.leg + KID.th + KID.R - 12;
const bust = (x, y, k, pose) => hero(x, y + HEADY * k, k, pose);
const THINK = { yaw: 0.1, look: [0.55, 0.75], browTilt: 0.12, mouth: 'smile', open: 1.06, armR: [-12, -128], armL: [-8, 6] };

window.ART = {
  avatar() { size(800, 800); const g = X.createRadialGradient(400, 360, 30, 400, 400, 470); g.addColorStop(0, '#9a7bf0'); g.addColorStop(0.5, '#4b3aa8'); g.addColorStop(1, '#171a42'); X.fillStyle = g; X.fillRect(0, 0, 800, 800);
    for (const [x, y, q, rot] of [[108, 250, 86, -0.25], [690, 215, 112, 0.22]]) { X.save(); X.translate(x, y); X.rotate(rot); X.font = `900 ${q * 1.5}px ${FONT}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.strokeStyle = C.ink; X.lineWidth = q * 0.28; X.strokeText('?', 0, 0); X.fillStyle = C.gold; X.fillText('?', 0, 0); X.restore(); }
    bust(400, 385, 1.82, { ...THINK, ...armTo('you', 'R', 400, 385 + HEADY * 1.82, 1.82, 470, 668) }); },
  banner() { size(2048, 1152); night(2048, 1152); bokeh(2048, 700, 55, 5); skyline(2048, 830, 260); glowAt(1470, 560, 420, '150,110,255', 0.55); glowAt(760, 560, 620, '255,190,60', 0.14);
    // everything that matters sits inside x 406..1642, y 407..745
    const px = 140, x = 470; logo(x, 620, px);
    const line = "You're the hero. Things get weird."; X.font = `800 46px ${FONT}`; X.textAlign = 'left'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = 11; X.strokeStyle = C.ink; X.strokeText(line, x + 6, 664); X.fillStyle = C.white; X.fillText(line, x + 6, 664);
    X.font = `900 32px ${FONT}`; const bw = X.measureText('SUBSCRIBE').width + 90; box(X, x + 6, 690, bw, 44, C.red, 22, 4, C.ink); X.fillStyle = '#fff'; X.textAlign = 'center'; X.fillText('SUBSCRIBE', x + 6 + bw / 2, 713);
    // the hero: head inside the safe strip, body running off below
    bust(1455, 548, 0.66, { yaw: -0.3, look: [-0.75, 0.1], mouth: 'happy', open: 1.08, browTilt: 0.1, armL: [-50, -140], armR: [10, -4] }); },
  safe() { window.ART.banner(); X.lineWidth = 3; X.strokeStyle = '#39ff88'; X.strokeRect(406, 407, 1236, 338); X.strokeStyle = '#ff5cf0'; X.strokeRect(0, 407, 2048, 338); },
  watermark() { size(150, 150); X.clearRect(0, 0, 150, 150); X.save(); X.beginPath(); X.arc(75, 75, 72, 0, 7); X.fillStyle = C.night2; X.fill(); X.clip(); bust(75, 82, 0.37, { yaw: 0, look: [0, 0], mouth: 'happy', open: 1.08 }); X.restore();
    X.beginPath(); X.arc(75, 75, 71, 0, 7); X.lineWidth = 6; X.strokeStyle = C.gold; X.stroke(); },
  logo() { size(1200, 440); X.clearRect(0, 0, 1200, 440); const px = 240; logo((1200 - logoWidth(px)) / 2, 370, px); },
};
