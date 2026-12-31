/* =============================================================================
   Isaac Young — Music portfolio entries
   Edit this file to add or replace videos and audio tracks.
   The page reads window.MUSIC_ENTRIES on load.

   ---------------------------------------------------------------------------
   BAND (YouTube video Isaac played in with a band)
     {
       title: "Exact video title",
       youtubeId: "dQw4w9WgXcQ",  // the ID from youtube.com/watch?v=THIS_PART
       // thumbnail is optional; defaults to https://img.youtube.com/vi/ID/hqdefault.jpg
       placeholder: false
     }
     Video cards show only the title (no credit/subtitle line).

   ORIGINALS (songs Isaac wrote — videos and audio)
     Video entries use the same fields as BAND, plus kind: "original".
     For a laptop video file instead of YouTube:
       video: "assets/video/my-song.mp4",
       poster: "assets/thumbs/my-song.jpg",
       youtubeId can be omitted
     Audio-only originals use the same card grid, with a play button:
       {
         title: "Track title",
         artist: "Artist or project name",
         description: "Short line",
         audio: "assets/audio/my-track.mp3",
         cover: "assets/audio/covers/my-track.svg",
         kind: "original",
         note: "with friends",                 // shows a "With Friends" badge
                                               // omit this for a "Solo" badge
         videoComingSoon: true,                // optional "Video coming soon" badge
         duration: 244,                        // seconds, optional
         placeholder: false
       }

   COVERS (solo covers and play-alongs)
     Same fields as BAND, plus kind: "cover".
     Laptop video: video + poster, omit youtubeId.

   File size notes
     GitHub rejects files over 100 MB. Keep audio and video under ~50 MB
     in assets/audio or assets/video. GitHub Pages has a ~1 GB soft limit
     for the whole site. Larger files: upload as an unlisted YouTube video
     and use youtubeId, or attach the file to a GitHub Release and set
     audio/video to the release asset URL.

   To replace a PLACEHOLDER entry: set placeholder to false, fill in the
   real title, and add a youtubeId, video, or audio path.
   ============================================================================= */

window.MUSIC_ENTRIES = {
  // Featured row at the top of the page (after the header). Each item points at an
  // existing entry below (by youtubeId, or by title for audio-only originals), so
  // nothing is duplicated.
  // label: small tag shown on the card. image: optional real photo used as the
  // artwork for an audio-only featured track (instead of its vinyl-style SVG cover).
  featured: [
    { youtubeId: "-3Ce8J_QrQ4", label: "Band" },
    { youtubeId: "SsF3BKlsc4Y", label: "Cover" },
    { youtubeId: "7pVDWpDE86k", label: "Original" }
  ],

  band: [
    {
      title: "Tonewall Jackson - CTMC",
      youtubeId: "-3Ce8J_QrQ4",
      highlight: true,
      placeholder: false
    },
    {
      title: "Tonewall Jackson - For All You Know (acoustic)",
      youtubeId: "9_BTIw-PuCs",
      placeholder: false
    },
    {
      title: "Flyntlock - One More Round",
      youtubeId: "a9nm-dHzzX8",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - Clarity",
      youtubeId: "iaoXljYqeEg",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - Bliss",
      youtubeId: "lB8KSCKDVyM",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - For All You Know",
      youtubeId: "u2KXXMwGb2s",
      placeholder: false
    },
    {
      title: "Flyntlock Legion Show",
      youtubeId: "X5bZMoSFUG8",
      placeholder: false
    },
    {
      title: "Blackberry Alley Studio | Driver.Man. Drum Day",
      youtubeId: "dR_MRW8RgY4",
      placeholder: false
    },
    {
      title: "Slunk - Driver.Man.",
      youtubeId: "p1SUbF_TZh4",
      placeholder: false
    }
  ],

  originals: [
    {
      title: "ElectroPhun",
      youtubeId: "7pVDWpDE86k",
      kind: "original",
      placeholder: false
    },
    {
      title: "Orion's Groove",
      artist: "Isaac Young",
      description: "Original recorded with friends.",
      audio: "assets/audio/orions-groove.mp3",
      waveform: "assets/audio/waveforms/orions-groove.json",
      cover: "assets/audio/covers/orions-groove.svg",
      kind: "original",
      note: "with friends",
      duration: 186,
      placeholder: false
    },
    {
      title: "ElectroPhun",
      artist: "Isaac Young",
      description: "Solo original.",
      audio: "assets/audio/electrophun.mp3",
      waveform: "assets/audio/waveforms/electrophun.json",
      cover: "assets/audio/covers/electrophun.svg",
      kind: "original",
      duration: 184,
      placeholder: false
    },
    {
      title: "This October Song",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/this-october-song.mp3",
      waveform: "assets/audio/waveforms/this-october-song.json",
      cover: "assets/audio/covers/this-october-song.svg",
      kind: "original",
      duration: 197,
      placeholder: false
    },
    {
      title: "Jazzy Jeff Demo",
      artist: "Isaac Young",
      description: "Original recorded with friends.",
      audio: "assets/audio/jazzy-jeff-demo.mp3",
      waveform: "assets/audio/waveforms/jazzy-jeff-demo.json",
      cover: "assets/audio/covers/jazzy-jeff-demo.svg",
      kind: "original",
      note: "with friends",
      duration: 119,
      placeholder: false
    },
    {
      title: "PickleSalad",
      artist: "Forever My Nightmare",
      description: "Original recorded with friends.",
      audio: "assets/audio/picklesalad.mp3",
      waveform: "assets/audio/waveforms/picklesalad.json",
      cover: "assets/audio/covers/picklesalad.svg",
      kind: "original",
      note: "with friends",
      duration: 244,
      placeholder: false
    },
    {
      title: "Orions Angst",
      artist: "Isaac Young",
      description: "Original recorded with friends.",
      audio: "assets/audio/orions-angst.mp3",
      waveform: "assets/audio/waveforms/orions-angst.json",
      cover: "assets/audio/covers/orions-angst.svg",
      kind: "original",
      note: "with friends",
      duration: 133,
      placeholder: false
    },
    {
      title: "Summer Rain Acoustic",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/summer-rain-acoustic.mp3",
      waveform: "assets/audio/waveforms/summer-rain-acoustic.json",
      cover: "assets/audio/covers/summer-rain-acoustic.svg",
      kind: "original",
      duration: 242,
      placeholder: false
    },
    {
      title: "Pre Fender Bender",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/pre-fender-bender.mp3",
      waveform: "assets/audio/waveforms/pre-fender-bender.json",
      cover: "assets/audio/covers/pre-fender-bender.svg",
      kind: "original",
      duration: 154,
      placeholder: false
    },
    {
      title: "The Beholder",
      artist: "Isaac Young",
      description: "Original recorded with friends.",
      audio: "assets/audio/the-beholder.mp3",
      waveform: "assets/audio/waveforms/the-beholder.json",
      cover: "assets/audio/covers/the-beholder.svg",
      kind: "original",
      note: "with friends",
      duration: 155,
      placeholder: false
    },
    {
      title: "Act 58",
      youtubeId: "-6gaF2-HU84",
      kind: "original",
      placeholder: false
    },
    {
      title: "OrisAci",
      artist: "Isaac Young",
      description: "Original recorded with friends.",
      audio: "assets/audio/orisaci.mp3",
      waveform: "assets/audio/waveforms/orisaci.json",
      cover: "assets/audio/covers/orisaci.svg",
      kind: "original",
      note: "with friends",
      duration: 177,
      placeholder: false
    },
    {
      title: "Theme Song",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/theme-song.mp3",
      waveform: "assets/audio/waveforms/theme-song.json",
      cover: "assets/audio/covers/theme-song.svg",
      kind: "original",
      duration: 159,
      placeholder: false
    },
    {
      title: "Unsure",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/unsure.mp3",
      waveform: "assets/audio/waveforms/unsure.json",
      cover: "assets/audio/covers/unsure.svg",
      kind: "original",
      duration: 104,
      placeholder: false
    },
    {
      title: "Jamnit Tres",
      artist: "Isaac Young",
      description: "Original.",
      audio: "assets/audio/jamnit-tres.mp3",
      waveform: "assets/audio/waveforms/jamnit-tres.json",
      cover: "assets/audio/covers/jamnit-tres.svg",
      kind: "original",
      duration: 164,
      placeholder: false
    }
  ],

  covers: [
    {
      title: "False Advertising - Personal Space (Drum play along)",
      youtubeId: "xJyg8G9B4HA",
      kind: "cover",
      placeholder: false
    },
    {
      title: "Incubus - Crowded Elevator (cover)",
      youtubeId: "SsF3BKlsc4Y",
      kind: "cover",
      placeholder: false
    },
    {
      title: "Incubus - Wish You Were Here (Drum Cover)",
      youtubeId: "dMYk601wpwk",
      thumbnail: "assets/thumbs/wish-you-were-here-drum-cover.jpg",
      kind: "cover",
      orientation: "portrait",
      placeholder: false
    }
  ]


};
