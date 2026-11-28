/* =============================================================================
   Isaac Young — Music portfolio entries
   Edit this file to add or replace videos and audio tracks.
   The page reads window.MUSIC_ENTRIES on load.

   ---------------------------------------------------------------------------
   BAND (YouTube video Isaac played in with a band)
     {
       title: "Exact video title",
       description: "Short line under the title",
       youtubeId: "dQw4w9WgXcQ",  // the ID from youtube.com/watch?v=THIS_PART
       // thumbnail is optional; defaults to https://img.youtube.com/vi/ID/hqdefault.jpg
       placeholder: false
     }

   SOLO (videos Isaac recorded on his own)
     Same fields as BAND, plus:
       kind: "original"  // a song he wrote
            or "cover"   // a cover of someone else's song
     For a laptop video file instead of YouTube:
       video: "assets/video/my-song.mp4",   // path relative to the site root
       poster: "assets/thumbs/my-song.jpg", // optional thumbnail
       youtubeId can be omitted

   TRACKS (audio only — shown in the visual player)
     {
       title: "Track title",
       artist: "Artist or project name",
       description: "Short line",
       audio: "assets/audio/my-track.mp3",
       waveform: "assets/audio/waveforms/my-track.json", // optional precomputed peaks
       cover: "assets/audio/covers/my-track.svg",
       kind: "original" | "cover" | "tbd",  // "tbd" until the type is confirmed
       note: "with friends",                 // optional extra badge
       videoComingSoon: true,                // optional "Video coming soon" badge
       youtubeId: "", video: "",             // fill later when a video is ready
       duration: 244,                        // seconds, optional
       placeholder: false
     }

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
  band: [
    {
      title: "Tonewall Jackson - For All You Know (acoustic)",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "9_BTIw-PuCs",
      placeholder: false
    },
    {
      title: "Flyntlock - One More Round",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "a9nm-dHzzX8",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - Clarity",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "iaoXljYqeEg",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - Bliss",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "lB8KSCKDVyM",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - For All You Know",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "u2KXXMwGb2s",
      placeholder: false
    },
    {
      title: "Flyntlock Legion Show",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "X5bZMoSFUG8",
      placeholder: false
    },
    {
      title: "Blackberry Alley Studio | Driver.Man. Drum Day",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "dR_MRW8RgY4",
      placeholder: false
    },
    {
      title: "Slunk - Driver.Man.",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "p1SUbF_TZh4",
      placeholder: false
    },
    {
      title: "Tonewall Jackson - CTMC",
      description: "Band performance · video by Luke Shellenberger",
      youtubeId: "-3Ce8J_QrQ4",
      placeholder: false
    }
  ],

  solo: [
    {
      title: "Act 58",
      description: "Solo original · video by isaacdrums",
      youtubeId: "-6gaF2-HU84",
      kind: "original",
      placeholder: false
    },
    {
      title: "False Advertising - Personal Space (Drum play along)",
      description: "Solo cover · video by isaacdrums",
      youtubeId: "xJyg8G9B4HA",
      kind: "cover",
      placeholder: false
    },
    {
      title: "Incubus - Crowded Elevator (cover)",
      description: "Solo cover · video by isaacdrums",
      youtubeId: "-7lxROQfUrI",
      kind: "cover",
      placeholder: false
    },
    {
      title: "Incubus - Wish You Were Here (Drum Cover)",
      description: "Solo drum cover, recorded as a laptop/phone video.",
      video: "assets/video/wish-you-were-here-drum-cover.mp4",
      poster: "assets/thumbs/wish-you-were-here-drum-cover.jpg",
      kind: "cover",
      orientation: "portrait",
      placeholder: false
    }
  ],

  tracks: [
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
      description: "Solo original. Video coming soon — add a youtubeId or video path later.",
      audio: "assets/audio/electrophun.mp3",
      waveform: "assets/audio/waveforms/electrophun.json",
      cover: "assets/audio/covers/electrophun.svg",
      kind: "original",
      videoComingSoon: true,
      youtubeId: "",
      video: "",
      duration: 184,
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
      title: "Original with Friends (title TBD)",
      artist: "Isaac Young",
      description: "Original recorded with friends. Title still to be confirmed.",
      audio: "assets/audio/original-with-friends-title-tbd.mp3",
      waveform: "assets/audio/waveforms/original-with-friends-title-tbd.json",
      cover: "assets/audio/covers/original-with-friends-title-tbd.svg",
      kind: "original",
      note: "with friends",
      duration: 132,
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
      duration: 165,
      placeholder: false
    }
  ]

};
