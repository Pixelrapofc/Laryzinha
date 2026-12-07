document.getElementById("year").textContent = new Date().getFullYear();

// Partículas/brasas vermelhas animadas no fundo.
const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let w = 0, h = 0, particles = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = innerWidth; h = innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({length: Math.min(95, Math.floor(w / 5))}, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 1.8 + .35,
    vy: Math.random() * .48 + .12,
    vx: (Math.random() - .5) * .22,
    a: Math.random() * .65 + .18,
    phase: Math.random() * 6.28
  }));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  const t = Date.now() * .001;
  for (const p of particles) {
    p.y -= p.vy; p.x += p.vx;
    if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
    if (p.x < -5) p.x = w + 5;
    if (p.x > w + 5) p.x = -5;
    const alpha = p.a * (.55 + .45 * Math.sin(t + p.phase));
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 42, 62, ${alpha})`; ctx.fill();
  }
  requestAnimationFrame(draw);
}
window.addEventListener("resize", resize);
resize(); draw();
