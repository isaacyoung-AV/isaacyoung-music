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
      // PLACEHOLDER: replace — add a laptop video file under assets/video/
      // and set video: "assets/video/your-file.mp4" (and a poster if you have one).
      title: "PLACEHOLDER: replace — Solo laptop video",
      description: "A solo video recorded on Isaac's laptop. Add a file under assets/video/ and set the video path in this entry.",
      video: "",
      poster: "assets/thumbs/placeholder-solo-video.svg",
      kind: "original",
      placeholder: true
    }
  ],

  tracks: [
    {
      title: "PickleSalad",
      artist: "Forever My Nightmare",
      description: "Audio track · type still to be confirmed",
      audio: "assets/audio/picklesalad.mp3",
      waveform: "assets/audio/waveforms/picklesalad.json",
      cover: "assets/audio/covers/picklesalad.svg",
      kind: "tbd",
      duration: 244,
      placeholder: false
    },
    {
      // PLACEHOLDER: replace — add an MP3 under assets/audio/
      title: "PLACEHOLDER: replace — Track 2",
      artist: "Title TBD",
      description: "Add an audio file under assets/audio/ and set the audio path in this entry.",
      audio: "",
      cover: "assets/audio/covers/placeholder-track-2.svg",
      kind: "tbd",
      placeholder: true
    },
    {
      // PLACEHOLDER: replace — add an MP3 under assets/audio/
      title: "PLACEHOLDER: replace — Track 3",
      artist: "Title TBD",
      description: "Add an audio file under assets/audio/ and set the audio path in this entry.",
      audio: "",
      cover: "assets/audio/covers/placeholder-track-3.svg",
      kind: "tbd",
      placeholder: true
    }
  ]
};
