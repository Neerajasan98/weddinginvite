import { $, coupleTitle, escapeHtml, firstName, formatDate, namesMarkup } from "./utils.js?v=16";

function setText(id, value) {
  $(id).textContent = value;
}

function familyCard(name, family) {
  if (!family) return "";
  const match = family.match(/^(Daughter of|Son of)\s+(.+)$/i);
  if (!match) return `<div><b>${escapeHtml(name)}</b>${escapeHtml(family)}</div>`;
  return `<div><b>${escapeHtml(name)}</b><small>${escapeHtml(match[1])}</small>${escapeHtml(match[2])}</div>`;
}

function timelineItem(label, main, sub) {
  if (!main) return "";
  return `<li><span class="day-dot" aria-hidden="true"></span><div><small>${escapeHtml(label)}</small><b>${escapeHtml(main)}</b>${
    sub ? `<span>${escapeHtml(sub)}</span>` : ""
  }</div></li>`;
}

const TRAVEL_ICONS = {
  Railway:
    '<svg class="travel-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="3" width="11" height="13.5" rx="2.4"/><path d="M6.5 9.2h11"/><circle cx="9.4" cy="13.2" r="0.85"/><circle cx="14.6" cy="13.2" r="0.85"/><path d="M9 16.5v2.2M15 16.5v2.2M5.5 20.5h13"/></svg>',
  Landmark:
    '<svg class="travel-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.4-5.6 6.4-10.3A6.4 6.4 0 0 0 5.6 10.7C5.6 15.4 12 21 12 21Z"/><circle cx="12" cy="10.6" r="2.15"/></svg>',
  Parking:
    '<svg class="travel-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.2"/><path d="M9 16.8V7.4h3.7a2.85 2.85 0 1 1 0 5.7H9"/></svg>',
  Airport:
    '<svg class="travel-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.2 13.4 3.4 15.6v-1.8l6.2-3.6V4.6a1.6 1.6 0 0 1 3.2 0v5.6l6.2 3.6v1.8l-6.8-2.2v5.1l2.1 1.5v1.5L12 20.4l-2.3 1.1V20l2.1-1.5v-5.1Z"/></svg>',
};

function travelIcon(label) {
  return TRAVEL_ICONS[label] || "";
}

export function renderInvitation(wedding) {
  const title = coupleTitle(wedding);
  document.title = `${title} · Wedding Invitation`;

  setText("seal-label", wedding.initials);
  setText("letter-om", wedding.invocation.mantra);
  $("letter-text").innerHTML = namesMarkup(wedding.bride, wedding.groom);

  $("invocation-om").textContent = wedding.invocation.mantra;
  $("invocation-en").textContent = wedding.invocation.english;

  $("hero-names").innerHTML = namesMarkup(wedding.bride, wedding.groom);

  const weekday = formatDate(wedding.start, { weekday: "long" });
  const dayNum = formatDate(wedding.start, { day: "numeric" });
  const monthYear = formatDate(wedding.start, { month: "long", year: "numeric" });
  const longDate = formatDate(wedding.start, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  setText("hero-date", `${weekday} · ${longDate}`);
  setText("hero-place", `${wedding.venueName}, Kozhikode`);
  setText("letter-date", `${weekday} · ${longDate}`);
  setText("letter-place", `${wedding.venueName} · Kozhikode`);
  setText("message", wedding.message);
  setText("day-note", wedding.dayNote);
  $("day-note").hidden = !wedding.dayNote;

  const families = [
    familyCard(wedding.bride, wedding.brideFamily),
    familyCard(wedding.groom, wedding.groomFamily),
  ].join("");
  $("families").hidden = !families;
  $("families").innerHTML = families;

  const sadya = wedding.sadya || {};
  $("details").innerHTML = `
    <div class="day-invite reveal in">
      <div class="day-date">
        <p class="day-week">${escapeHtml(weekday)}</p>
        <p class="day-num">${escapeHtml(dayNum)}</p>
        <p class="day-month">${escapeHtml(monthYear)}</p>
      </div>
      <div class="day-rule" aria-hidden="true"></div>
      <ol class="day-timeline">
        ${timelineItem(wedding.ceremonyLabel, wedding.timeText, "India time")}
        ${timelineItem("Sadya", sadya.timeText, sadya.note)}
        ${timelineItem("Venue", wedding.venueName, wedding.venueAddress)}
      </ol>
    </div>
  `;

  setText("venue-name", wedding.venueName);
  setText("venue-address", wedding.venueAddress);
  $("map").src = `https://www.google.com/maps?q=${encodeURIComponent(wedding.mapQuery)}&output=embed`;
  $("directions").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(wedding.mapQuery)}`;

  const travel = wedding.travel || {};
  const travelItems = [
    ["Railway", travel.railway],
    ["Landmark", travel.landmark],
    ["Parking", travel.parking],
    ["Airport", travel.airport],
  ].filter(([, value]) => value);

  $("travel").hidden = travelItems.length === 0;
  $("travel-cards").innerHTML = `<ol class="travel-list">${travelItems
    .map(
      ([label, value]) =>
        `<li><span class="travel-dot" aria-hidden="true"></span><div><small>${travelIcon(label)}${escapeHtml(label)}</small><p>${escapeHtml(value)}</p></div></li>`
    )
    .join("")}</ol>`;

  const reception = wedding.reception;
  const receptionSection = $("reception-section");
  if (reception?.enabled && reception.venueName) {
    receptionSection.hidden = false;
    setText("reception-time", reception.timeText);
    setText("reception-venue", reception.venueName);
    setText("reception-address", reception.venueAddress);
    $("reception-directions").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      reception.mapQuery || reception.venueName
    )}`;
  } else {
    receptionSection.hidden = true;
  }

  $("footer-names").innerHTML = namesMarkup(firstName(wedding.bride), firstName(wedding.groom));
  setText("footer-note", wedding.footerNote);

  const description = `${title} are getting married on ${longDate} at ${wedding.venueName}, Kozhikode.`;
  document.querySelector('meta[name="description"]').setAttribute("content", description);
  document.querySelector('meta[property="og:title"]').setAttribute("content", `${title} are getting married`);
  document.querySelector('meta[property="og:description"]').setAttribute(
    "content",
    `${weekday}, ${longDate} · ${wedding.venueName}, Kozhikode`
  );
  document.querySelector('meta[name="twitter:title"]').setAttribute("content", `${title} are getting married`);
  document.querySelector('meta[name="twitter:description"]').setAttribute(
    "content",
    `${weekday}, ${longDate} · ${wedding.venueName}, Kozhikode`
  );

  const ogImage = document.querySelector('meta[property="og:image"]');
  const absoluteImage = new URL(ogImage.getAttribute("content"), location.href).href;
  ogImage.setAttribute("content", absoluteImage);
  document.querySelector('meta[name="twitter:image"]').setAttribute("content", absoluteImage);
}
