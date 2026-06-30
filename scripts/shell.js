const heroShell = document.querySelector(".hero-shell");
const heroSize = {
  width: 1536,
  height: 771,
  top: 68,
  left: 55,
};

function setHeroScale() {
  if (!heroShell) return;

  const fitScale = Math.min(
    (window.innerWidth - heroSize.left) / (heroSize.width - heroSize.left),
    (window.innerHeight - heroSize.top) / (heroSize.height - heroSize.top),
  );
  const scale = Math.min(1, fitScale);

  heroShell.style.setProperty("--hero-scale", scale.toFixed(4));
}

setHeroScale();
window.addEventListener("resize", setHeroScale);
