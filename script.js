const hero = document.getElementById("hero");
const heroBg = document.querySelector(".hero-bg");
const heroContent = document.querySelector(".hero-content");

let ticking = false;

const applyScrollEffects = () => {
  if (!hero || !heroBg || !heroContent) return;

  const rect = hero.getBoundingClientRect();
  const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
  const textVisible = window.scrollY < 1;
  const blur = (progress * 20).toFixed(2);

  heroContent.classList.toggle("is-hidden", !textVisible);
  heroBg.style.filter = `blur(${blur}px)`;

  ticking = false;
};

const onScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(applyScrollEffects);
    ticking = true;
  }
};

window.addEventListener("scroll", onScroll);
window.addEventListener("resize", applyScrollEffects);
window.addEventListener("load", applyScrollEffects);
