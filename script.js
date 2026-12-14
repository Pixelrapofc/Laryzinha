document.getElementById("year").textContent = new Date().getFullYear();

// Neve suave para o tema natalino.
const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let w = 0, h = 0, flakes = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = innerWidth; h = innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  flakes = Array.from({length: Math.min(85, Math.floor(w / 6))}, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 2.1 + .6,
    vy: Math.random() * .65 + .22,
    vx: (Math.random() - .5) * .35,
    a: Math.random() * .58 + .22,
    phase: Math.random() * 6.28
  }));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  const t = Date.now() * .001;
  for (const p of flakes) {
    p.y += p.vy; p.x += p.vx + Math.sin(t + p.phase) * .12;
    if (p.y > h + 5) { p.y = -5; p.x = Math.random() * w; }
    if (p.x < -5) p.x = w + 5;
    if (p.x > w + 5) p.x = -5;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 232, ${p.a})`; ctx.fill();
  }
  requestAnimationFrame(draw);
}
window.addEventListener("resize", resize);
resize(); draw();
