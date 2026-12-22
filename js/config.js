/**
 * Edit wedding details here. Other files read from this object.
 * Times use India time (+05:30).
 *
 * Leave a field as "" to hide it.
 */
export const WEDDING = {
  bride: "Neeraja",
  groom: "Akshay",
  initials: "N&A",

  invocation: {
    mantra: "ॐ",
    malayalam: "ശ്രീ ഗണേശായ നമഃ",
    english: "With the blessings of the Almighty",
  },

  message:
    "With the blessings of the Almighty and our beloved elders, we request the pleasure of your presence, with family, at our wedding. Kindly join us to witness the sacred thaali ceremony and bless us as we begin our new life together.",

  brideFamily: "Daughter of Indira P & Santhosh Kumar NK",
  groomFamily: "Son of Sugandhi P & Sunil Prakash A",

  start: "2027-02-21T12:20:00+05:30",
  end: "2027-02-21T13:00:00+05:30",
  timeText: "12:20 PM – 1:00 PM",
  ceremonyLabel: "Muhoortham · Thaali",

  sadya: {
    timeText: "1:00 PM",
    note: "After the thaali, at the venue.",
  },

  venueName: "Himaya Convention Centre",
  venueAddress: "Kozhikode Bypass, Nochad, Kerala 673614",
  mapQuery: "Himaya Convention Centre, Kozhikode Bypass, Nochad, Kerala 673614",

  travel: {
    railway: "Quilandi Railway Station (QLD), about 11 km from Nochad. Kozhikode Main (CLT) is about 30 km away.",
    landmark: "On Kozhikode Bypass (NH-66) at Nochad / Velliyur.",
    parking: "Parking is available at the venue.",
    airport: "Calicut International Airport (CCJ).",
  },

  // Set enabled: true and fill venue details if there is an evening reception.
  reception: {
    enabled: false,
    start: "2027-02-21T18:00:00+05:30",
    end: "2027-02-21T21:00:00+05:30",
    timeText: "6:00 PM onwards",
    venueName: "",
    venueAddress: "",
    mapQuery: "",
  },

  // Digits only, with country code. Example: "919876543210". Empty hides RSVP.
  whatsappNumber: "918606061513",

  // Example: "assets/audio/music.mp3". Empty hides the music button.
  musicFile: "",

  footerNote: "Your presence is the greatest gift. We can't wait to celebrate with you.",
  shareText: "You're invited to Neeraja & Akshay's wedding",
};
