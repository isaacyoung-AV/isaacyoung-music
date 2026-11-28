# Isaac Young — Music

Personal music portfolio site, hosted on GitHub Pages.

**Live site:** https://isaacyoung-av.github.io/isaacyoung-music/

This repository is separate from the AV portfolio at [isaacyoung-av.github.io](https://isaacyoung-av.github.io).

## What's on the site

- **Band** — YouTube videos of music Isaac played in with bands. Thumbnails load first; the player starts when you click.
- **Solo** — Videos Isaac recorded on his own, tagged **Original** or **Cover**.
- **Tracks** — Audio-only recordings in a visual player (cover, waveform, play/seek, track list).

## How to add a YouTube video

1. Open `assets/entries.js`.
2. Copy an existing entry in `band` or `solo`.
3. Paste the YouTube ID (the part after `v=` in the URL). Example: `https://www.youtube.com/watch?v=9_BTIw-PuCs` → `youtubeId: "9_BTIw-PuCs"`.
4. Set the title to the real video title, write a short description, and set `placeholder: false`.
5. For solo videos, set `kind: "original"` or `kind: "cover"`.

Thumbnails come from `https://img.youtube.com/vi/YOUR_ID/hqdefault.jpg` unless you set `thumbnail`.

## How to add a laptop video

1. Keep the file under **~50 MB** (GitHub's hard limit is 100 MB per file; the Pages site has a ~1 GB soft limit).
2. Put the file in `assets/video/`, for example `assets/video/my-song.mp4`.
3. In `assets/entries.js`, in the `solo` list, set:

```js
{
  title: "Song title",
  description: "Short line",
  video: "assets/video/my-song.mp4",
  poster: "assets/thumbs/my-song.jpg", // optional
  kind: "original",
  placeholder: false
}
```

If the file is larger than that, upload it to YouTube as an **unlisted** video and use `youtubeId` instead, or attach it to a [GitHub Release](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) and set `video` to the release asset URL.

## How to add an audio track

1. Prefer MP3 around 192 kbps, kept under **~50 MB**, in `assets/audio/`.
2. Optional cover image or SVG in `assets/audio/covers/`.
3. Optional waveform JSON in `assets/audio/waveforms/` with this shape: `{ "peaks": [0, 0.2, 0.9, ...], "duration": 244 }`. If you omit it, the site draws a simple fallback wave.
4. Add an entry to `tracks` in `assets/entries.js`:

```js
{
  title: "Track title",
  artist: "Artist or project name",
  description: "Short line",
  audio: "assets/audio/my-track.mp3",
  waveform: "assets/audio/waveforms/my-track.json",
  cover: "assets/audio/covers/my-track.svg",
  kind: "original", // or "cover", or "tbd" until you decide
  duration: 180,
  placeholder: false
}
```

5. Remove or replace any entry whose title starts with `PLACEHOLDER: replace`.

## Local preview

Open `index.html` in a browser, or from this folder run:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080/. Relative paths are used so the site also works at the GitHub Pages project URL `/isaacyoung-music/`.
