(() => {
  const layer = document.getElementById("snow");
  if (!layer) return;
  const count = matchMedia("(max-width:600px)").matches ? 38 : 62;
  const symbols = ["❄", "✦", "·", "❅"];
  for (let i=0;i<count;i++) {
    const f=document.createElement("span");
    f.className="flake";
    f.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    f.style.left=(Math.random()*100)+"%";
    f.style.animationDuration=(7+Math.random()*12)+"s";
    f.style.animationDelay=(-Math.random()*18)+"s";
    f.style.fontSize=(7+Math.random()*13)+"px";
    f.style.setProperty("--drift",(-45+Math.random()*90)+"px");
    layer.appendChild(f);
  }
})();