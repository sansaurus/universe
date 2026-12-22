# Our Little Universe

A private birthday website. React, Vite, Tailwind CSS, Framer Motion, Lucide icons.
No backend.

## Run it

Needs Node.js 20.19 or newer (22 recommended).

```bash
npm install
```

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173).

To try it on your phone (same Wi-Fi), then open the "Network" address:

```bash
npm run dev -- --host
```

## Make it yours

| What | Where |
| --- | --- |
| Name, messages, captions | `src/data/content.js` |
| Welcome photo | `public/photos/welcome.jpg` |
| Music (used in a later phase) | `public/music/our-song.mp3` |

A missing photo shows a labelled placeholder. Set `welcome.photo` to `null` to hide the frame.

## Test checklist

- [ ] Her name and your messages appear, with no `[brackets]` left
- [ ] The photo shows
- [ ] "Enter My Universe" moves to the next screen
- [ ] "Home" and the phone's Back button both return to the Welcome page
- [ ] It looks right on a phone, without sideways scrolling
- [ ] With "Reduce motion" on in device settings, the floating shapes stay still

## Deploy to Netlify

```bash
npm run build
```

Drag the `dist` folder onto https://app.netlify.com/drop, or connect a Git
repository (settings come from `netlify.toml`).

## Privacy

Anyone who has the site's address can see everything on it: photos, letters and
music. The `noindex` setting asks search engines not to list it, but it is not a
password. If you use GitHub, make the repository **private**.
