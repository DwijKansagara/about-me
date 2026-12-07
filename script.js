if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -5%" });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

const aboutHairline = document.getElementById("aboutHairline");
const aboutSvg = aboutHairline?.querySelector(".about-hairline");
if (aboutHairline && aboutSvg && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const topLayer = aboutSvg.querySelector(".iso-layer-top");
  const backLayer = aboutSvg.querySelector(".iso-layer-back");
  aboutHairline.addEventListener("pointermove", (e) => {
    const r = aboutHairline.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    aboutSvg.style.transform = `perspective(480px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
    if (topLayer) topLayer.style.transform = `translateY(${(-ny * 4).toFixed(1)}px)`;
    if (backLayer) backLayer.style.transform = `translateY(${(ny * 4).toFixed(1)}px)`;
  });
  aboutHairline.addEventListener("pointerleave", () => {
    aboutSvg.style.transform = "";
    if (topLayer) topLayer.style.transform = "";
    if (backLayer) backLayer.style.transform = "";
  });
}
