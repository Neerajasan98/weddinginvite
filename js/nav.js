import { prefersReducedMotion } from "./utils.js?v=8";

const SECTION_IDS = ["invite", "invite-note", "day", "venue", "rsvp-section"];
const NAV_FOR = {
  invite: "#invite",
  "invite-note": "#invite",
  day: "#day",
  venue: "#venue",
  "rsvp-section": "#rsvp-section",
};

function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target || target.hidden) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function bindNav() {
  const nav = document.getElementById("invite-nav");
  const hint = document.getElementById("scroll-hint");
  const links = [...nav.querySelectorAll("a")];

  const markActive = () => {
    const marker = 88;
    let current = "invite";
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (!section || section.hidden) return;
      if (section.getBoundingClientRect().top <= marker) current = id;
    });
    const href = NAV_FOR[current];
    links.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === href);
    });
  };

  const syncNav = () => {
    const locked = document.body.classList.contains("locked");
    const hero = document.getElementById("invite");
    const pastHero = window.scrollY > Math.max(80, (hero?.offsetHeight || 0) * 0.35);
    nav.hidden = locked || !pastHero;
    document.body.classList.toggle("nav-visible", !nav.hidden);
    const rsvp = document.getElementById("rsvp-section");
    const rsvpLink = nav.querySelector('a[href="#rsvp-section"]');
    if (rsvpLink) rsvpLink.hidden = Boolean(rsvp?.hidden);
    markActive();
  };

  hint?.addEventListener("click", () => scrollToId("invite-note"));

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToId(link.getAttribute("href").slice(1));
    });
  });

  const lockWatcher = new MutationObserver(syncNav);
  lockWatcher.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("scroll", syncNav, { passive: true });
  window.addEventListener("resize", syncNav);
  syncNav();
}
