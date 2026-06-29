const heroShell = document.querySelector(".hero-shell");
const heroSize = {
  width: 1536,
  height: 771,
};

function setHeroScale() {
  if (!heroShell) return;

  const scale = Math.min(
    window.innerWidth / heroSize.width,
    window.innerHeight / heroSize.height,
  );

  heroShell.style.setProperty("--hero-scale", scale.toFixed(4));
}

setHeroScale();
window.addEventListener("resize", setHeroScale);
