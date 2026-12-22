import { WEDDING } from "./config.js?v=13";
import { bindCalendar } from "./calendar.js?v=12";
import { startCountdown } from "./countdown.js?v=8";
import { bindEnvelope } from "./envelope.js?v=20";
import { bindMusic } from "./music.js?v=8";
import { bindNav } from "./nav.js?v=3";
import { renderInvitation } from "./render.js?v=17";
import { observeReveals } from "./reveal.js?v=17";
import { bindRsvp } from "./rsvp.js?v=12";
import { bindShare } from "./share.js?v=8";

renderInvitation(WEDDING);
bindCalendar(WEDDING);
startCountdown(WEDDING);
bindRsvp(WEDDING);
bindShare(WEDDING);

const music = bindMusic(WEDDING);
bindEnvelope({ onOpen: () => music.playOnOpen() });
bindNav();
observeReveals();
