# Neeraja & Akshay · Wedding Invitation

A mobile-first wedding invitation for a Kerala Hindu wedding. Guests open an envelope, then see the muhoortham, sadya, venue, travel notes, countdown, and WhatsApp RSVP.

## Edit details

Open `js/config.js`. That is the only file you need to change for names, families, time, venue, WhatsApp, and music.

Fill these before sharing:

- `brideFamily` / `groomFamily` — parent names
- `whatsappNumber` — digits only, with country code, e.g. `9198XXXXXXXX`
- `sadya.timeText` — exact lunch time, if you have it
- `reception.enabled` — set `true` if there is an evening reception
- `musicFile` — e.g. `assets/audio/music.mp3`

## Preview locally

ES modules need a local server. From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Live invite

The invitation is hosted on GitHub Pages:

[https://neerajasan98.github.io/weddinginvite/](https://neerajasan98.github.io/weddinginvite/)
