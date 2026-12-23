import { WEDDING } from "./config.js?v=15";
import { bindCalendar } from "./calendar.js?v=14";
import { startCountdown } from "./countdown.js?v=8";
import { bindEnvelope } from "./envelope.js?v=23";
import { bindMusic } from "./music.js?v=8";
import { bindNav } from "./nav.js?v=4";
import { renderInvitation } from "./render.js?v=23";
import { observeReveals } from "./reveal.js?v=17";
import { bindShare } from "./share.js?v=8";

renderInvitation(WEDDING);
bindCalendar(WEDDING);
startCountdown(WEDDING);
bindShare(WEDDING);

const music = bindMusic(WEDDING);
bindEnvelope({ onOpen: () => music.playOnOpen() });
bindNav();
observeReveals();
