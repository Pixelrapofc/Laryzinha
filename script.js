(() => {
  const layer = document.getElementById("snow");
  if (!layer) return;
  const count = window.matchMedia("(max-width: 600px)").matches ? 28 : 48;
  const symbols = ["❄", "·", "✦"];
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${7 + Math.random() * 12}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.fontSize = `${6 + Math.random() * 9}px`;
    flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    layer.appendChild(flake);
  }
})();
