# Neeraja & Akshay · Wedding Invitation

A mobile-first wedding invitation for a Kerala Hindu wedding. Guests open an envelope, then see the muhoortham, sadya, venue, travel notes, and countdown.

**Wedding:** Sunday, 21 February 2027  
**Muhoortham:** 12:20 PM – 1:00 PM IST  
**Sadya:** 1:00 PM, after the thaali  
**Venue:** Himaya Convention Centre, Kozhikode Bypass, Nochad, Kerala 673614  
**Before the wedding:** There is no function before the wedding day.

## Edit details

Open `js/config.js`. That is the only file you need to change for names, families, time, venue, and music.

Already filled in:

- Bride’s parents: Indira P & Santhosh Kumar NK
- Groom’s parents: Sugandhi P & Sunil Prakash A

Still optional:

- `musicFile` — add a track such as `assets/audio/music.mp3`
- `reception.enabled` — leave `false`; there is no evening reception

## Project files

```
index.html          Page structure
css/                Styles
js/config.js        Wedding details
js/                 Envelope, countdown, share, map
assets/svg/         Favicon and nilavilakku
assets/images/      WhatsApp preview image
assets/audio/       Optional music
```

## Preview locally

ES modules need a local server. From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Hosting

The live invite is:

[https://neeraja-weds-akshay.neerajas010.workers.dev](https://neeraja-weds-akshay.neerajas010.workers.dev)

The site files are also on GitHub:

[https://github.com/Neerajasan98/weddinginvite](https://github.com/Neerajasan98/weddinginvite)

GitHub Pages is not live yet. A contributor can push changes, but the repo owner must turn Pages on.

### GitHub Pages

The repo owner should:

1. Open **Settings → Pages**
2. Set **Source** to **Deploy from a branch**
3. Choose `main` and `/ (root)`, then save

The invite will then be at [https://neerajasan98.github.io/weddinginvite/](https://neerajasan98.github.io/weddinginvite/).

### Cloudflare Pages

Cloudflare can redeploy automatically after every push to `main`.

1. Open [https://dash.cloudflare.com](https://dash.cloudflare.com)
2. Go to **Workers & Pages → Create → Pages → Connect to Git**
3. Select the GitHub repo
4. Use production branch `main`, no build command, and output directory `/`

Cloudflare only lists repositories on the GitHub account that owns them. A contributor cannot connect `Neerajasan98/weddinginvite` from their own Cloudflare login. The owner can connect it, or a contributor can fork the repo and connect the fork.

### Netlify

Upload the site folder at [https://app.netlify.com/drop](https://app.netlify.com/drop). `index.html` must sit at the top of the upload. This is a one-time upload unless the Netlify site is later connected to GitHub.
