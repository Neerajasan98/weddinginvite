import { prefersReducedMotion } from "./utils.js?v=8";

function refreshMap() {
  const iframe = document.getElementById("map");
  if (!iframe?.src) return;
  iframe.src = iframe.src;
}

export function observeReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (prefersReducedMotion()) {
    nodes.forEach((node) => node.classList.add("in"));
    refreshMap();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          if (entry.target.classList.contains("map")) refreshMap();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(refreshMap, 250);
  });
}
