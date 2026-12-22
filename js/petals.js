import { prefersReducedMotion } from "./utils.js?v=8";

export function dropPetals(count) {
  if (prefersReducedMotion()) return;

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    petal.style.animationDuration = `${6 + Math.random() * 5}s`;
    petal.style.animationDelay = `${Math.random() * 3}s`;
    petal.addEventListener("animationend", () => petal.remove());
    document.body.appendChild(petal);
  }
}
