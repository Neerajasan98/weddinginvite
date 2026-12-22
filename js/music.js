import { $ } from "./utils.js?v=8";

export function bindMusic(wedding) {
  const audio = $("audio");
  const button = $("music");

  if (!wedding.musicFile) {
    return { playOnOpen() {} };
  }

  audio.src = wedding.musicFile;
  button.hidden = false;

  const syncLabel = () => {
    const playing = !audio.paused;
    button.textContent = playing ? "❚❚" : "♪";
    button.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  };

  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (_) {
        /* Autoplay can be blocked until a tap. */
      }
    } else {
      audio.pause();
    }
    syncLabel();
  });

  return {
    async playOnOpen() {
      try {
        await audio.play();
        syncLabel();
      } catch (_) {
        syncLabel();
      }
    },
  };
}
