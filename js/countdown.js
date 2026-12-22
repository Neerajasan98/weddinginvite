import { $ } from "./utils.js?v=8";

function kolkataDay(date) {
  return date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export function startCountdown(wedding) {
  const root = $("countdown");
  const kicker = $("countdown-kicker");
  const heading = $("countdown-heading");

  function tick() {
    const now = new Date();
    const start = new Date(wedding.start);
    const sameDay = kolkataDay(now) === kolkataDay(start);
    const diff = start - now;

    if (sameDay) {
      kicker.textContent = "The Wedding Day";
      heading.textContent = "Today is the day. We can't wait to see you.";
      root.innerHTML = `<p class="lead">Today: thaali at ${wedding.timeText}</p>`;
      return false;
    }

    kicker.textContent = "Counting the days";
    heading.textContent = "Until We Tie the Knot";

    if (diff <= 0) {
      root.innerHTML = `<p class="lead">Today is the day. We can't wait to see you.</p>`;
      return false;
    }

    let rest = diff;
    root.innerHTML = [
      [86400000, "Days"],
      [3600000, "Hours"],
      [60000, "Mins"],
      [1000, "Secs"],
    ]
      .map(([ms, label]) => {
        const value = Math.floor(rest / ms);
        rest -= value * ms;
        return `<div class="unit"><b>${String(value).padStart(2, "0")}</b><small>${label}</small></div>`;
      })
      .join("");
    return true;
  }

  if (tick()) {
    const timer = setInterval(() => {
      if (!tick()) clearInterval(timer);
    }, 1000);
  }
}
