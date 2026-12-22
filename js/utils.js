export const $ = (id) => document.getElementById(id);

export const firstName = (name) => name.trim().split(/\s+/)[0];

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatDate(iso, options) {
  return new Date(iso).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    ...options,
  });
}

export function calendarStamp(iso) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function coupleTitle(wedding) {
  return `${firstName(wedding.bride)} & ${firstName(wedding.groom)}`;
}

function loveName(name) {
  return [...String(name)]
    .map((ch) => {
      if (ch === "j") {
        return `<span class="j-love"><span class="j-stem">ȷ</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-7.2-4.4-9.3-8.2C.6 9.4 2.2 5.8 5.7 5.2c2-.3 3.8.6 4.8 2.1 1-1.5 2.8-2.4 4.8-2.1 3.5.6 5.1 4.2 3 7.6C19.2 16.6 12 21 12 21Z"/></svg></i></span>`;
      }
      return escapeHtml(ch);
    })
    .join("");
}

export function namesMarkup(bride, groom) {
  return `<span class="n">${loveName(bride)}</span><span class="amp">&amp;</span><span class="n">${loveName(groom)}</span>`;
}

export function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
