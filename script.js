(() => {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dots = [], frame = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = Array.from({length: Math.min(65, Math.floor(w / 6))}, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: .5 + Math.random() * 1.5, phase: Math.random() * 6.28,
      speed: .006 + Math.random() * .014
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h); frame++;
    for (const p of dots) {
      const alpha = .12 + (Math.sin(frame * p.speed + p.phase) + 1) * .2;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 226, 170, ${alpha})`;
      ctx.shadowBlur = 9; ctx.shadowColor = "rgba(232, 205, 145, .6)";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize, {passive: true});
  draw();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();