// Shared canvas drawing helpers for the four hand-painted scenes.
// Everything is vector shapes drawn in code: no images, no fonts to load.
// A seeded generator keeps sparkle/star scatter identical on both panels,
// so the only differences are the deliberate ones from levels.js.

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(ctx, stops, w = 600, h = 520) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, color = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 600, y = rnd() * maxY, r = 0.8 + rnd() * 1.9;
    ctx.globalAlpha = 0.35 + rnd() * 0.65;
    circle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function cloud(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 6, 20], [-30, 7, 19], [12, -10, 18]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 46 * s, y, 92 * s, 14 * s);
}

export function lantern(ctx, x, y, s, body, cap = '#5b3a29') {
  glow(ctx, x, y, 34 * s, 'rgba(255,196,86,0.35)');
  line(ctx, x, y - 30 * s, x, y - 16 * s, '#3a2c22', 2);
  ellipse(ctx, x, y, 15 * s, 18 * s, body);
  ctx.strokeStyle = 'rgba(120,60,20,0.45)';
  ctx.lineWidth = 1.4;
  for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, 15 * s * Math.cos(k)), 18 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRR(ctx, x - 8 * s, y - 21 * s, 16 * s, 6 * s, 2, cap);
  fillRR(ctx, x - 8 * s, y + 15 * s, 16 * s, 6 * s, 2, cap);
  line(ctx, x, y + 21 * s, x, y + 30 * s, '#c94f4f', 3);
  circle(ctx, x, y, 5 * s, '#fff3c4');
}

export function tree(ctx, x, y, s, leaf, trunk = '#4a3423') {
  fillRR(ctx, x - 5 * s, y - 46 * s, 10 * s, 48 * s, 4, trunk);
  line(ctx, x, y - 40 * s, x - 26 * s, y - 66 * s, trunk, 6 * s);
  line(ctx, x, y - 44 * s, x + 24 * s, y - 72 * s, trunk, 6 * s);
  for (const [dx, dy, r] of [[0, -92, 40], [-34, -70, 28], [34, -72, 29], [-12, -112, 26], [18, -108, 24]]) {
    circle(ctx, x + dx * s, y + dy * s, r * s, leaf);
  }
}

export function pine(ctx, x, y, s, color, snow = null) {
  fillRR(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, 3, '#4a3423');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s, top = y - (34 + i * 30) * s;
    poly(ctx, [[x - w, y - 12 * s - i * 28 * s], [x + w, y - 12 * s - i * 28 * s], [x, top - 26 * s]], color);
    if (snow) poly(ctx, [[x - w * 0.45, top - 2 * s], [x + w * 0.45, top - 2 * s], [x, top - 26 * s]], snow);
  }
}

export function windowLit(ctx, x, y, w, h, lit, frame = '#3c2d20') {
  fillRR(ctx, x - 3, y - 3, w + 6, h + 6, 3, frame);
  fillRR(ctx, x, y, w, h, 2, lit ? '#ffd97a' : '#2c3550');
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.1, 'rgba(255,205,100,0.30)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.5);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.5);
}

export function bunting(ctx, x1, y1, x2, y2, colors, sag = 26, n = 9) {
  ctx.strokeStyle = 'rgba(40,30,20,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[x - 9, y], [x + 9, y], [x, y + 17]], colors[i % colors.length]);
  }
}
