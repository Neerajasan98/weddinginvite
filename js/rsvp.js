import { $, coupleTitle } from "./utils.js?v=12";

export function bindRsvp(wedding) {
  const section = $("rsvp-section");
  if (!wedding.whatsappNumber) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  $("rsvp").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const lines = [
      `RSVP – ${coupleTitle(wedding)}'s wedding`,
      `Name: ${form.get("name")}`,
      String(form.get("attending")),
      `Guests: ${form.get("guests")}`,
    ];
    if (form.get("note")) lines.push(`Note: ${form.get("note")}`);

    window.open(
      `https://wa.me/${wedding.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener"
    );
  });
}
