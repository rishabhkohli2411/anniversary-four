# For Mruganshi · 4 Years of Us 💕

A one-page, static love letter website — no backend, free to host anywhere.

## Quick start (do this tonight)

1. **Add your photos.** Drop 10 photos into `photos/`, named `photo1.jpg` … `photo10.jpg`. Full instructions are in [photos/HOW_TO_ADD_PHOTOS.txt](photos/HOW_TO_ADD_PHOTOS.txt).
2. **Preview locally.** Double-click `index.html`, or from this folder run:
   ```bash
   python3 -m http.server 8000
   ```
   then open http://localhost:8000
3. **Deploy (free).** Pick the easiest below. The whole thing is under 1 MB without photos — deploys in seconds.

---

## Deploy — 3 equally free options, easiest first

### Option A · Netlify Drop (takes 30 seconds, no account required)
1. Open https://app.netlify.com/drop
2. Drag the entire `anniversary_four` folder onto the page.
3. You get a URL like `https://dreamy-love-abc123.netlify.app` instantly.
4. (Optional) Sign in to rename it to `mruganshi-and-shubham.netlify.app`.

### Option B · Vercel (also free, slicker URL)
1. Create a free account at https://vercel.com
2. Click **Add New → Project → Import → Upload** and drop the folder.
3. Done. Custom domains are free too.

### Option C · GitHub Pages (if you want version control)
1. Create a new public repo on GitHub (e.g., `four-years-of-us`).
2. Upload all files (or `git push` them).
3. Repo → **Settings → Pages → Source: `main` branch → `/ (root)`**.
4. Your site will be at `https://<username>.github.io/four-years-of-us/` in ~1 minute.

---

## Customize the words

Everything you might want to tweak lives in `index.html`:

| What | Where in `index.html` |
|---|---|
| Captions under each photo | `<figcaption>` tags inside `<figure class="polaroid">` |
| Year subtitles (e.g. "where it began") | `.chapter__subtitle` |
| Chapter quotes | `<blockquote class="chapter__quote">` |
| The love letter | `<section class="letter">` |
| Signature (currently "Shubham") | `<p class="letter__signature">` |
| Finale ("Here's to year five.") | `<section class="finale">` |

The palette lives in `styles.css` at the top under `:root`. Change `--rose`, `--wine`, `--blush` if you want a different mood.

---

## What's included

- `index.html` — the page itself
- `styles.css` — all the design
- `script.js` — countdown, petals, scroll reveals
- `photos/` — where your 10 photos go
- `README.md` — you're reading it

No build step, no dependencies, no backend. Open in any browser, done.

---

## The countdown

It targets **April 19, 2026, 00:00 IST** (India Standard Time). Before that, it counts down. At the stroke of midnight IST, it flips to a celebratory "Today." message and starts counting how long you've been married-to-the-idea for. Works in any timezone — the JavaScript uses a fixed UTC offset so everyone sees the same moment.

If you want a different date/time, edit the `TARGET_ISO` constant in `script.js` (line ~62).

---

Happy 4th, Mruganshi. 🌸
