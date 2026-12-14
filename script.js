(() => {
  const layer = document.getElementById("snow");
  if (!layer) return;
  const count = matchMedia("(max-width:600px)").matches ? 70 : 120;
  const symbols = ["❄", "❅", "❆", "✦", "•", "·"];
  for (let i = 0; i < count; i++) {
    const f = document.createElement("span");
    const size = 6 + Math.random() * 16;
    f.className = "flake";
    f.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    f.style.left = (Math.random() * 100) + "%";
    f.style.fontSize = size + "px";
    f.style.opacity = size > 15 ? 0.6 : 0.95;
    if (size > 15) f.style.filter = "blur(1px)";
    f.style.animationDuration = (16 - size * 0.5 + Math.random() * 8) + "s";
    f.style.animationDelay = (-Math.random() * 20) + "s";
    f.style.setProperty("--drift", (-70 + Math.random() * 140) + "px");
    layer.appendChild(f);
  }
})();
