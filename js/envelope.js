import { $ } from "./utils.js?v=8";
import { dropPetals } from "./petals.js?v=8";

export function bindEnvelope({ onOpen }) {
  const cover = $("cover");
  const openButton = $("open-btn");

  const open = () => {
    if (cover.classList.contains("open")) return;
    window.scrollTo(0, 0);
    cover.classList.add("open");
    cover.setAttribute("aria-hidden", "true");
    cover.setAttribute("inert", "");
    setTimeout(() => {
      cover.classList.add("gone");
      document.body.classList.remove("locked");
      dropPetals(22);
      $("main").focus({ preventScroll: true });
    }, 2700);
    onOpen?.();
  };

  openButton.addEventListener("click", open);
  openButton.focus();
}
