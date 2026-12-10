# _Kvisuals portfolio website

A fast, single-page portfolio. **Everything you'll want to change lives in `config.js`.**

## Preview it
Double-click `index.html` to open it in your browser. It needs no server.

## Common updates (all in `config.js`)

| I want to… | Do this in `config.js` |
|---|---|
| Add a new video | 1. Put the video in `assets/videos/` and a cover image in `assets/posters/`.<br>2. Copy one `{ title: …, video: …, poster: … }` line in `projects`, paste it, and change the details. |
| Use a YouTube or Vimeo video | Put the link in `video`, e.g. `video: "https://youtu.be/abc123"`. |
| Remove or reorder projects | Delete or move lines in `projects`. The page follows the same order. |
| Change the showreel | Edit `showreel` (video, poster, label). |
| Switch to a light theme | `theme.mode: "light"` |
| Change the highlight colour | `theme.accent: "#5B8CFF"` (any hex colour) |
| Change the heading font or size | `theme.headingFont` (Space Grotesk, Syne, Archivo, Playfair Display), `theme.headingSize` (small, medium, large) |
| Show 2 or 3 projects per row | `theme.workColumns: 2` |
| Hide a section | Set it to `false` in `sections`, e.g. `services: false` |
| Turn off the scroll animations | `theme.scrollEffects: false` |
| Turn off the "Loading KVisuals" screen | `theme.loadingScreen: false` |
| Change contact details or socials | Edit `contact` and `socials` |
| Change the Google search title | Edit `seo` |

Save the file and refresh the browser to see your change. If the page goes blank, a comma or quote is probably missing in `config.js`. Check the last line you edited.

## Link previews (WhatsApp, LinkedIn, X)
After the site is online, open `index.html` and replace `YOUR-SITE-ADDRESS` with your real address
(for example `kvisuals.netlify.app`). The preview card uses `assets/share-image.jpg`.

## Keep it fast
- Keep each video under about 20 MB (1080p, H.264 .mp4). HandBrake's "Fast 1080p30" preset works well.
- Keep cover images around 1280 px wide. `.webp` is smallest, but `.jpg` works too.
- Project videos only start loading when someone presses play.
- For longer films, upload them to YouTube or Vimeo and paste the link instead.

## Put it online (free)
- **Netlify Drop:** go to app.netlify.com/drop and drag this whole folder onto the page. You get a link straight away.
- **GitHub Pages:** create a repository, upload these files, then go to Settings › Pages › Deploy from branch (`main`, root).
- **Vercel:** put these files in a GitHub repository, then on vercel.com choose Add New › Project › Import that repository. Leave Framework Preset as "Other" and the build settings empty, then click Deploy. Or, with Node.js installed, run `npx vercel --prod` inside this folder. `vercel.json` already holds the speed settings.
- **Cloudflare Pages** works too: there's no build step, just upload the folder.

You can connect your own domain (for example kvisuals.in) from your host's settings.

## Files
- `config.js`: your content and settings
- `index.html`, `app.js`, `styles.css`: the site itself (no need to edit)
- `assets/`: logo, photos, videos, posters, icons, share image
- `_headers`: speed settings for Netlify / Cloudflare (ignored elsewhere)
- `vercel.json`: speed settings for Vercel
