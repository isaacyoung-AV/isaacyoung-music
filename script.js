/* Isaac Young — Music portfolio */
(function () {
  "use strict";

  const data = window.MUSIC_ENTRIES || { band: [], solo: [], tracks: [], originals: [], covers: [] };
  const PLAY_SVG = '<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE_SVG = '<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';

  function el(tag, attrs, html) {
    const n = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v == null || v === false) return;
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else n.setAttribute(k, v === true ? "" : v);
      });
    }
    if (html) n.innerHTML = html;
    return n;
  }

  function isWithFriends(entry) {
    return /friend/i.test(entry.note || "");
  }

  function kindBadge(entry) {
    const wrap = el("div", { class: "badges" });
    if (entry.placeholder) {
      wrap.appendChild(el("span", { class: "badge badge-placeholder", text: "Placeholder: replace" }));
    }
    if (entry.kind === "original") {
      wrap.appendChild(el("span", { class: "badge badge-original", text: "Original" }));
      if (isWithFriends(entry)) wrap.appendChild(el("span", { class: "badge badge-friends", text: "With Friends" }));
      else wrap.appendChild(el("span", { class: "badge badge-solo", text: "Solo" }));
    } else if (entry.kind === "cover") {
      wrap.appendChild(el("span", { class: "badge badge-cover", text: "Cover" }));
    } else if (entry.kind === "tbd") {
      wrap.appendChild(el("span", { class: "badge badge-tbd", text: "Type TBD" }));
    }
    if (entry.note && !isWithFriends(entry)) {
      wrap.appendChild(el("span", { class: "badge badge-note", text: entry.note }));
    }
    if (entry.videoComingSoon) wrap.appendChild(el("span", { class: "badge badge-soon", text: "Video coming soon" }));
    if (entry.highlight) wrap.appendChild(el("span", { class: "badge badge-highlight", text: "Featured" }));
    return wrap.childNodes.length ? wrap : null;
  }

  function ytThumb(id) {
    return "https://img.youtube.com/vi/" + id + "/hqdefault.jpg";
  }

  function bindThumbFallback(img, id) {
    img.addEventListener("error", function onErr() {
      const src = img.getAttribute("src") || "";
      if (src.indexOf("maxresdefault") !== -1) {
        img.src = "https://img.youtube.com/vi/" + id + "/hqdefault.jpg";
      } else if (src.indexOf("hqdefault") !== -1) {
        img.src = "https://img.youtube.com/vi/" + id + "/mqdefault.jpg";
      } else {
        img.removeEventListener("error", onErr);
      }
    });
  }

  function loadYouTube(media, id, title) {
    pauseAudio();
    const keepLabel = media.querySelector(".featured-label");
    media.innerHTML = "";
    if (keepLabel) media.appendChild(keepLabel);
    const iframe = el("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0",
      title: title || "YouTube video",
      allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
      allowfullscreen: true
    });
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    media.appendChild(iframe);
  }

  function youtubeLite(entry) {
    const media = el("div", { class: "media" + (entry.orientation === "portrait" ? " is-portrait" : "") });
    const id = entry.youtubeId;
    const title = entry.title || "Video";
    const btn = el("button", {
      class: "yt-lite",
      type: "button",
      "aria-label": "Play " + title
    });
    const img = el("img", {
      src: entry.thumbnail || (entry.highlight ? "https://img.youtube.com/vi/" + id + "/maxresdefault.jpg" : ytThumb(id)),
      alt: "",
      loading: "lazy"
    });
    bindThumbFallback(img, id);
    const orb = el("span", { class: "play-orb" }, PLAY_SVG);
    btn.appendChild(img);
    btn.appendChild(orb);
    btn.addEventListener("click", function () {
      loadYouTube(media, id, title);
    });
    media.appendChild(btn);
    return media;
  }

  function fileVideo(entry) {
    const media = el("div", { class: "media" + (entry.orientation === "portrait" ? " is-portrait" : "") });
    const v = el("video", {
      controls: true,
      playsinline: true,
      preload: "metadata"
    });
    if (entry.poster) v.setAttribute("poster", entry.poster);
    v.setAttribute("src", entry.video);
    v.addEventListener("play", pauseAudio);
    media.appendChild(v);
    return media;
  }

  function placeholderMedia(entry) {
    const media = el("div", { class: "media" });
    const img = el("img", {
      src: entry.poster || entry.thumbnail || "assets/thumbs/placeholder-solo-video.svg",
      alt: "",
      loading: "lazy"
    });
    media.appendChild(img);
    return media;
  }

  // opts (Featured row only): { featured: true, label: "Band", backdrop: "blur" }
  function videoCard(entry, opts) {
    opts = opts || {};
    const inFeatured = !!opts.featured;
    const card = el("article", { class: "card" + (entry.placeholder ? " is-placeholder" : "") + (entry.highlight && !inFeatured ? " is-featured" : "") + (inFeatured ? " featured-card" : "") });
    let mediaEl;
    if (entry.youtubeId) mediaEl = youtubeLite(entry);
    else if (entry.video) mediaEl = fileVideo(entry);
    else mediaEl = placeholderMedia(entry);
    if (inFeatured) {
      if (opts.backdrop === "blur") {
        const thumb = mediaEl.querySelector("img");
        if (thumb) {
          mediaEl.classList.add("has-backdrop");
          mediaEl.insertBefore(el("img", { class: "media-backdrop", src: thumb.getAttribute("src"), alt: "", "aria-hidden": "true" }), mediaEl.firstChild);
        }
      }
      if (opts.label) mediaEl.appendChild(el("span", { class: "featured-label", text: opts.label }));
    }
    card.appendChild(mediaEl);
    const body = el("div", { class: "card-body" });
    const badges = kindBadge(entry);
    if (badges && !inFeatured) body.appendChild(badges);
    if (entry.highlight && !inFeatured) body.appendChild(el("p", { class: "card-eyebrow", text: "Featured performance" }));
    body.appendChild(el("h3", { text: entry.title || "Untitled" }));
    card.appendChild(body);
    return card;
  }

  function fmt(t) {
    if (!isFinite(t) || t < 0) return "0:00";
    const s = Math.floor(t);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + String(r).padStart(2, "0");
  }

  /* ---------- Real waveforms (peaks from assets/audio/waveforms/*.json) ---------- */
  const peaksCache = {};
  function loadPeaks(url) {
    if (!url) return Promise.resolve(null);
    if (!peaksCache[url]) {
      peaksCache[url] = fetch(url)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { return Array.isArray(j.peaks) ? j.peaks : null; })
        .catch(function () { return null; });
    }
    return peaksCache[url];
  }

  const waves = [];
  function Wave(host, opts) {
    this.host = host;
    this.canvas = host.querySelector("canvas") || host.appendChild(document.createElement("canvas"));
    this.ctx = this.canvas.getContext("2d");
    this.peaks = null;
    this.progress = 0;
    this.hover = -1;
    this.bar = (opts && opts.bar) || 2;
    this.gap = (opts && opts.gap) || 1;
    waves.push(this);
    const self = this;
    if (window.ResizeObserver) new ResizeObserver(function () { self.draw(); }).observe(host);
    host.addEventListener("pointermove", function (ev) {
      const r = host.getBoundingClientRect();
      self.hover = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
      self.draw();
    });
    host.addEventListener("pointerleave", function () { self.hover = -1; self.draw(); });
  }
  Wave.prototype.setPeaks = function (p) {
    // Display-scale the real peaks per track so dynamics read clearly on loud masters.
    if (p && p.length) {
      const sorted = p.slice().sort(function (a, b) { return a - b; });
      const lo = sorted[Math.floor(sorted.length * 0.03)], hi = sorted[sorted.length - 1] || 1;
      const span = Math.max(0.0001, hi - lo);
      p = p.map(function (v) { return 0.1 + 0.9 * Math.pow(Math.min(1, Math.max(0, (v - lo) / span)), 1.25); });
    }
    this.peaks = p; this.draw();
  };
  Wave.prototype.setProgress = function (p) {
    p = Math.min(1, Math.max(0, p || 0));
    if (Math.abs(p - this.progress) < 0.0005) return;
    this.progress = p;
    this.draw();
  };
  Wave.prototype.draw = function () {
    const c = this.canvas, ctx = this.ctx;
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const step = this.bar + this.gap;
    const n = Math.max(1, Math.floor((w + this.gap) / step));
    const mid = h / 2;
    const played = this.progress * w;
    const hov = this.hover >= 0 ? this.hover * w : -1;
    const src = this.peaks;
    for (let i = 0; i < n; i++) {
      let v = 0.08;
      if (src && src.length) {
        const a = Math.floor(i * src.length / n), b = Math.max(a + 1, Math.floor((i + 1) * src.length / n));
        let m = 0;
        for (let k = a; k < b && k < src.length; k++) if (src[k] > m) m = src[k];
        v = Math.max(0.06, m);
      }
      const x = i * step;
      const bh = Math.max(2, v * (h - 2));
      if (x + this.bar <= played) ctx.fillStyle = "#e0a24a";
      else if (hov >= 0 && x <= hov) ctx.fillStyle = "rgba(240,192,120,.55)";
      else ctx.fillStyle = "rgba(244,236,227,.22)";
      ctx.fillRect(x, mid - bh / 2, this.bar, bh);
    }
  };

  /* ---------- Shared audio player ---------- */
  const audio = new Audio();
  audio.preload = "metadata";
  let currentEntry = null;
  let currentCard = null;
  const audioCards = [];   // { entry, card, wave } in playlist order
  const featuredAudioCards = [];   // featured-row mirrors of audio entries (not part of the playlist order)

  const np = {
    root: document.getElementById("now-playing"),
    title: document.getElementById("np-title"),
    artist: document.getElementById("np-artist"),
    cover: document.getElementById("np-cover"),
    play: document.getElementById("np-play"),
    prev: document.getElementById("np-prev"),
    next: document.getElementById("np-next"),
    close: document.getElementById("np-close"),
    cur: document.getElementById("np-cur"),
    dur: document.getElementById("np-dur"),
    waveHost: document.getElementById("np-wave")
  };
  const npWave = np.waveHost ? new Wave(np.waveHost, { bar: 2, gap: 1 }) : null;

  function pausePageVideos() {
    document.querySelectorAll("video").forEach(function (v) {
      try { v.pause(); } catch (e) {}
    });
  }

  function indexOfEntry(entry) {
    for (let i = 0; i < audioCards.length; i++) if (audioCards[i].entry === entry) return i;
    return -1;
  }

  function curDuration(entry) {
    if (entry === currentEntry && isFinite(audio.duration) && audio.duration) return audio.duration;
    return entry ? (entry.duration || 0) : 0;
  }

  function syncCardUI() {
    const playing = !!currentEntry && !audio.paused && !audio.ended;
    audioCards.concat(featuredAudioCards).forEach(function (item) {
      const isCur = item.entry === currentEntry;
      const on = playing && isCur;
      item.card.classList.toggle("is-playing", on);
      item.card.classList.toggle("is-current", isCur);
      const btn = item.card.querySelector(".audio-play");
      if (btn) btn.setAttribute("aria-label", (on ? "Pause " : "Play ") + (item.entry.title || "track"));
      const duration = curDuration(item.entry);
      const current = isCur ? (audio.currentTime || 0) : 0;
      const ratio = duration ? current / duration : 0;
      if (item.wave) item.wave.setProgress(ratio);
      const slider = item.card.querySelector(".wave");
      if (slider) setWaveA11y(slider, item.entry, current, duration);
      const cur = item.card.querySelector(".audio-time-cur");
      const durEl = item.card.querySelector(".audio-time-dur");
      if (cur) cur.textContent = fmt(current);
      if (durEl) durEl.textContent = fmt(duration);
    });
    syncNowPlaying(playing);
  }

  function syncNowPlaying(playing) {
    if (!np.root || !currentEntry) return;
    const duration = curDuration(currentEntry);
    const current = audio.currentTime || 0;
    np.root.classList.toggle("is-playing", playing);
    np.play.setAttribute("aria-label", playing ? "Pause" : "Play");
    np.cur.textContent = fmt(current);
    np.dur.textContent = fmt(duration);
    const ratio = duration ? current / duration : 0;
    if (npWave) npWave.setProgress(ratio);
    np.waveHost.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    np.waveHost.setAttribute("aria-valuetext", fmt(current) + " of " + fmt(duration));
    const i = indexOfEntry(currentEntry);
    np.next.disabled = i < 0 || audioCards.length < 2;
  }

  function showNowPlaying(entry) {
    if (!np.root) return;
    np.title.textContent = entry.title || "Untitled";
    np.artist.textContent = entry.artist || "Isaac Young";
    if (entry.cover) np.cover.src = entry.cover;
    if (npWave) {
      npWave.progress = 0;
      npWave.setPeaks(null);
      loadPeaks(entry.waveform).then(function (p) { if (currentEntry === entry) npWave.setPeaks(p); });
    }
    if (np.root.hidden) {
      np.root.hidden = false;
      document.body.classList.add("has-player");
      requestAnimationFrame(function () {
        np.root.classList.add("is-visible");
        if (npWave) npWave.draw();
      });
    }
    if ("mediaSession" in navigator && window.MediaMetadata) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: entry.title || "Untitled",
          artist: entry.artist || "Isaac Young",
          album: "Isaac Young · Originals"
        });
      } catch (e) {}
    }
  }

  function hideNowPlaying() {
    if (!np.root) return;
    np.root.classList.remove("is-visible");
    document.body.classList.remove("has-player");
    setTimeout(function () { if (!np.root.classList.contains("is-visible")) np.root.hidden = true; }, 260);
  }

  function pauseAudio() {
    if (!audio.paused) audio.pause();
    syncCardUI();
  }

  function playEntry(entry, card) {
    if (!entry || !entry.audio) return;
    pausePageVideos();
    if (currentEntry !== entry) {
      currentEntry = entry;
      const i = indexOfEntry(entry);
      currentCard = card || (i >= 0 ? audioCards[i].card : null);
      audio.src = entry.audio;
      showNowPlaying(entry);
    } else if (np.root && np.root.hidden) {
      showNowPlaying(entry);
    }
    const p = audio.play();
    if (p && p.catch) p.catch(function () {});
    syncCardUI();
  }

  function toggleEntry(entry, card) {
    if (currentEntry === entry && !audio.paused) pauseAudio();
    else playEntry(entry, card);
  }

  function playIndex(i) {
    if (!audioCards.length) return;
    const n = audioCards.length;
    const item = audioCards[((i % n) + n) % n];
    playEntry(item.entry, item.card);
  }

  function nextTrack() { playIndex(indexOfEntry(currentEntry) + 1); }
  function prevTrack() {
    if ((audio.currentTime || 0) > 3) { audio.currentTime = 0; syncCardUI(); return; }
    playIndex(indexOfEntry(currentEntry) - 1);
  }

  function setWaveA11y(host, entry, current, duration) {
    const title = (entry && entry.title) || "track";
    if (!entry || entry !== currentEntry) {
      host.removeAttribute("role");
      host.removeAttribute("tabindex");
      host.removeAttribute("aria-valuemin");
      host.removeAttribute("aria-valuemax");
      host.removeAttribute("aria-valuenow");
      host.removeAttribute("aria-valuetext");
      host.setAttribute("aria-label", "Waveform for " + title);
      return;
    }
    const ratio = duration ? current / duration : 0;
    host.setAttribute("role", "slider");
    host.setAttribute("tabindex", "0");
    host.setAttribute("aria-label", "Seek in " + title);
    host.setAttribute("aria-valuemin", "0");
    host.setAttribute("aria-valuemax", "100");
    host.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    host.setAttribute("aria-valuetext", fmt(current) + " of " + fmt(duration));
  }

  function seekTo(entry, ratio) {
    if (currentEntry !== entry) return;
    const apply = function () {
      if (isFinite(audio.duration) && audio.duration) {
        audio.currentTime = ratio * audio.duration;
        syncCardUI();
      }
    };
    if (isFinite(audio.duration) && audio.duration && audio.readyState >= 1) apply();
    else audio.addEventListener("loadedmetadata", apply, { once: true });
  }

  function bindScrub(host, getEntry) {
    const MOVE_PX = 8;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let ignored = false;

    function ratioAt(ev) {
      const r = host.getBoundingClientRect();
      return Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    }

    function isScrubbable(entry) {
      return !!entry && entry === currentEntry;
    }

    function reset() {
      pointerId = null;
      dragging = false;
      ignored = false;
    }

    host.addEventListener("pointerdown", function (ev) {
      const entry = getEntry();
      if (!isScrubbable(entry) || ev.button) return;
      pointerId = ev.pointerId;
      startX = ev.clientX;
      startY = ev.clientY;
      dragging = false;
      ignored = false;
    });

    host.addEventListener("pointermove", function (ev) {
      if (pointerId === null || ev.pointerId !== pointerId || ignored) return;
      const entry = getEntry();
      if (!isScrubbable(entry)) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (dragging) {
        if (isFinite(audio.duration) && audio.duration) {
          audio.currentTime = ratioAt(ev) * audio.duration;
          syncCardUI();
        }
        return;
      }
      if (Math.hypot(dx, dy) <= MOVE_PX) return;
      // Vertical movement is a scroll; don't seek. Horizontal drag still scrubs.
      if (Math.abs(dy) >= Math.abs(dx)) {
        ignored = true;
        return;
      }
      dragging = true;
      try { host.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault();
      seekTo(entry, ratioAt(ev));
    });

    host.addEventListener("pointerup", function (ev) {
      if (pointerId === null || ev.pointerId !== pointerId) return;
      const entry = getEntry();
      const wasIgnored = ignored;
      const wasDragging = dragging;
      const moved = Math.hypot(ev.clientX - startX, ev.clientY - startY) > MOVE_PX;
      reset();
      if (wasIgnored || wasDragging || moved || !isScrubbable(entry)) return;
      ev.preventDefault();
      seekTo(entry, ratioAt(ev));
    });

    host.addEventListener("pointercancel", function (ev) {
      if (pointerId === null || ev.pointerId !== pointerId) return;
      reset();
    });

    host.addEventListener("keydown", function (ev) {
      const entry = getEntry();
      if (!isScrubbable(entry)) return;
      const keys = { ArrowRight: 5, ArrowLeft: -5, ArrowUp: 10, ArrowDown: -10 };
      if (ev.key === "Home" || ev.key === "End") {
        ev.preventDefault();
        seekTo(entry, ev.key === "Home" ? 0 : 0.999);
        return;
      }
      if (!(ev.key in keys)) return;
      ev.preventDefault();
      if (!audio.duration) return;
      audio.currentTime = Math.min(audio.duration, Math.max(0, (audio.currentTime || 0) + keys[ev.key]));
      syncCardUI();
    });
  }

  let trackNo = 0;
  // opts (Featured row only): { featured: true, label: "Original", image: "..." }
  function audioCard(entry, opts) {
    opts = opts || {};
    const inFeatured = !!opts.featured;
    if (!inFeatured) trackNo += 1;
    const card = el("article", { class: "card audio-card" + (entry.placeholder ? " is-placeholder" : "") + (inFeatured ? " featured-card featured-audio" : "") });
    // Subtle per-track variety: shift the warm glow position + vinyl tilt.
    const seed = (entry.title || "").split("").reduce(function (a, ch) { return (a * 31 + ch.charCodeAt(0)) >>> 0; }, 7);
    card.style.setProperty("--glow-x", (24 + (seed % 52)) + "%");
    card.style.setProperty("--glow-y", (22 + ((seed >> 5) % 40)) + "%");
    card.style.setProperty("--tilt", ((seed >> 9) % 360) + "deg");

    const media = el("div", { class: "media audio-media" });
    if (inFeatured && opts.image) {
      media.classList.add("has-photo");
      media.appendChild(el("img", { class: "featured-photo", src: opts.image, alt: "", loading: "lazy" }));
    }
    const platter = el("div", { class: "card-platter", "aria-hidden": "true" });
    const vinyl = el("div", { class: "vinyl" });
    vinyl.appendChild(el("span", { class: "vinyl-grooves" }));
    if (entry.cover) vinyl.appendChild(el("img", { class: "cover-label", src: entry.cover, alt: "", loading: "lazy" }));
    vinyl.appendChild(el("span", { class: "vinyl-spindle" }));
    platter.appendChild(vinyl);
    media.appendChild(platter);
    if (!inFeatured) media.appendChild(el("span", { class: "track-no", "aria-hidden": "true", text: String(trackNo).padStart(2, "0") }));
    if (inFeatured && opts.label) media.appendChild(el("span", { class: "featured-label", text: opts.label }));

    const playBtn = el("button", { class: "audio-play", type: "button", "aria-label": "Play " + (entry.title || "track") });
    playBtn.appendChild(el("span", { class: "play-orb" }, PLAY_SVG + PAUSE_SVG));
    playBtn.addEventListener("click", function () { toggleEntry(entry, card); });
    media.appendChild(playBtn);
    card.appendChild(media);

    const row = el("div", { class: "wave-row" });
    const cur = el("span", { class: "audio-time audio-time-cur", text: "0:00" });
    const waveHost = el("div", {
      class: "wave",
      "aria-label": "Waveform for " + (entry.title || "track")
    });
    waveHost.appendChild(el("canvas"));
    const durEl = el("span", { class: "audio-time audio-time-dur", text: fmt(entry.duration || 0) });
    row.appendChild(cur); row.appendChild(waveHost); row.appendChild(durEl);
    if (inFeatured) media.appendChild(row);
    else card.appendChild(row);

    const wave = new Wave(waveHost, { bar: 2, gap: 1 });
    loadPeaks(entry.waveform).then(function (p) { wave.setPeaks(p); });
    bindScrub(waveHost, function () { return entry; });

    const body = el("div", { class: "card-body" });
    const badges = kindBadge(entry);
    if (badges && !inFeatured) body.appendChild(badges);
    if (entry.artist && !inFeatured) body.appendChild(el("p", { class: "card-artist", text: entry.artist }));
    body.appendChild(el("h3", { text: entry.title || "Untitled" }));
    if (entry.description && !inFeatured) body.appendChild(el("p", { text: entry.description }));
    card.appendChild(body);

    (inFeatured ? featuredAudioCards : audioCards).push({ entry: entry, card: card, wave: wave });
    return card;
  }

  function entryCard(entry) {
    if (entry.audio && !entry.youtubeId && !entry.video) return audioCard(entry);
    return videoCard(entry);
  }

  function mountCards(id, entries) {
    const root = document.getElementById(id);
    if (!root) return;
    root.innerHTML = "";
    entries.forEach(function (e) { root.appendChild(entryCard(e)); });
  }

  audio.addEventListener("timeupdate", syncCardUI);
  audio.addEventListener("loadedmetadata", syncCardUI);
  audio.addEventListener("play", syncCardUI);
  audio.addEventListener("pause", syncCardUI);
  audio.addEventListener("ended", function () {
    const i = indexOfEntry(currentEntry);
    if (i >= 0 && i < audioCards.length - 1) {
      playIndex(i + 1);           // auto-advance through the originals
    } else {
      audio.currentTime = 0;
      syncCardUI();
    }
  });

  // Smooth progress between timeupdate events while playing.
  (function tick() {
    if (currentEntry && !audio.paused) syncCardUI();
    requestAnimationFrame(tick);
  })();

  if (np.root) {
    np.play.addEventListener("click", function () { if (currentEntry) toggleEntry(currentEntry, currentCard); });
    np.next.addEventListener("click", nextTrack);
    np.prev.addEventListener("click", prevTrack);
    np.close.addEventListener("click", function () { pauseAudio(); hideNowPlaying(); });
    np.cover.addEventListener("click", function () {
      if (currentCard) currentCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    bindScrub(np.waveHost, function () { return currentEntry; });
  }

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", function () { if (currentEntry) playEntry(currentEntry); });
      navigator.mediaSession.setActionHandler("pause", pauseAudio);
      navigator.mediaSession.setActionHandler("nexttrack", nextTrack);
      navigator.mediaSession.setActionHandler("previoustrack", prevTrack);
    } catch (e) {}
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.code !== "Space") return;
    const tag = (ev.target && ev.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || tag === "A" || (ev.target && ev.target.getAttribute && ev.target.getAttribute("role") === "slider")) return;
    if (!currentEntry) return;
    ev.preventDefault();
    toggleEntry(currentEntry, currentCard);
  });

  /* ---------- Boot ---------- */
  const covers = (data.covers && data.covers.length)
    ? data.covers
    : (data.solo || []).filter(function (e) { return e.kind === "cover"; });
  const originals = (data.originals && data.originals.length)
    ? data.originals
    : (data.solo || []).filter(function (e) { return e.kind === "original"; }).concat(data.tracks || []);

  // Featured row: look each youtubeId up in the existing lists and reuse that entry.
  (function mountFeatured() {
    const root = document.getElementById("featured-grid");
    if (!root || !data.featured) return;
    const all = (data.band || []).concat(covers, originals);
    data.featured.forEach(function (f) {
      const entry = all.filter(function (e) {
        if (f.youtubeId) return e.youtubeId && e.youtubeId === f.youtubeId;
        return f.title && (e.title || "").toLowerCase() === f.title.toLowerCase();
      })[0];
      if (!entry) return;
      const opts = { featured: true, label: f.label, image: f.image };
      if (entry.audio && !entry.youtubeId && !entry.video) root.appendChild(audioCard(entry, opts));
      else root.appendChild(videoCard(entry, opts));
    });
  })();

  mountCards("band-grid", data.band || []);
  mountCards("originals-grid", originals);
  mountCards("covers-grid", covers);

  // "Listen to originals" CTA: scroll to the section and start track 1.
  document.querySelectorAll("[data-play-first]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!currentEntry && audioCards.length) playIndex(0);
    });
  });

  window.addEventListener("resize", function () { waves.forEach(function (w) { w.draw(); }); });
})();
