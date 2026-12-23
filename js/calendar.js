import { calendarStamp, coupleTitle } from "./utils.js?v=8";

function googleCalendarUrl({ title, start, end, location, details }) {
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${calendarStamp(start)}/${calendarStamp(end)}` +
    `&location=${encodeURIComponent(location)}` +
    `&details=${encodeURIComponent(details)}`
  );
}

function icsStamp(iso) {
  return calendarStamp(iso);
}

function downloadIcs({ title, start, end, location, details, filename }) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `DTSTAMP:${icsStamp(new Date().toISOString())}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${details}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function bindCalendar(wedding) {
  const title = `Wedding of ${coupleTitle(wedding)}`;
  const sadya = wedding.sadya?.timeText ? ` Sadya: ${wedding.sadya.timeText}.` : "";
  const dayNote = wedding.dayNote ? ` ${wedding.dayNote}` : "";
  const details = `${wedding.ceremonyLabel}: ${wedding.timeText}.${sadya}${dayNote}`;
  const google = document.getElementById("calendar");
  const apple = document.getElementById("calendar-ics");

  google.href = googleCalendarUrl({
    title,
    start: wedding.start,
    end: wedding.end,
    location: wedding.mapQuery,
    details,
  });

  apple.addEventListener("click", () => {
    downloadIcs({
      title,
      start: wedding.start,
      end: wedding.end,
      location: wedding.mapQuery,
      details,
      filename: `${coupleTitle(wedding).replaceAll(" ", "-")}-wedding.ics`,
    });
  });
}
