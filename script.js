/* Isaac Young — Music portfolio */
(function () {
  "use strict";

  const data = window.MUSIC_ENTRIES || { band: [], solo: [], tracks: [] };
  const PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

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

  function kindBadge(entry) {
    const wrap = el("div", { class: "badges" });
    if (entry.placeholder) {
      wrap.appendChild(el("span", { class: "badge badge-placeholder", text: "Placeholder: replace" }));
    }
    if (entry.kind === "original") wrap.appendChild(el("span", { class: "badge badge-original", text: "Original" }));
    else if (entry.kind === "cover") wrap.appendChild(el("span", { class: "badge badge-cover", text: "Cover" }));
    else if (entry.kind === "tbd") wrap.appendChild(el("span", { class: "badge badge-tbd", text: "Type TBD" }));
    if (entry.note) wrap.appendChild(el("span", { class: "badge badge-note", text: entry.note }));
    if (entry.videoComingSoon) wrap.appendChild(el("span", { class: "badge badge-soon", text: "Video coming soon" }));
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
    media.innerHTML = "";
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
    const media = el("div", { class: "media" });
    const id = entry.youtubeId;
    const title = entry.title || "Video";
    const btn = el("button", {
      class: "yt-lite",
      type: "button",
      "aria-label": "Play " + title
    });
    const img = el("img", {
      src: entry.thumbnail || ytThumb(id),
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
    const media = el("div", { class: "media" });
    const v = el("video", {
      controls: true,
      playsinline: true,
      preload: "metadata"
    });
    if (entry.poster) v.setAttribute("poster", entry.poster);
    v.setAttribute("src", entry.video);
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

  function videoCard(entry) {
    const card = el("article", { class: "card" + (entry.placeholder ? " is-placeholder" : "") });
    let mediaEl;
    if (entry.youtubeId && !entry.placeholder) mediaEl = youtubeLite(entry);
    else if (entry.video && !entry.placeholder) mediaEl = fileVideo(entry);
    else mediaEl = placeholderMedia(entry);
    if (entry.orientation === "portrait") mediaEl.classList.add("is-portrait");
    card.appendChild(mediaEl);

    const body = el("div", { class: "card-body" });
    const badges = kindBadge(entry);
    if (badges) body.appendChild(badges);
    body.appendChild(el("h3", { text: entry.title || "Untitled" }));
    if (entry.description) body.appendChild(el("p", { text: entry.description }));
    card.appendChild(body);
    return card;
  }

  function mountVideos(id, entries) {
    const root = document.getElementById(id);
    if (!root) return;
    root.innerHTML = "";
    if (!entries.length) {
      root.appendChild(el("p", { class: "lead", text: "Nothing here yet." }));
      return;
    }
    entries.forEach(function (e) { root.appendChild(videoCard(e)); });
  }

  /* ---------- Audio player ---------- */
  const tracks = data.tracks || [];
  const audio = new Audio();
  audio.preload = "metadata";
  audio.setAttribute("playsinline", "");
  let audioCtx = null, analyser = null, sourceNode = null;
  let currentIndex = -1;
  let wavePeaks = [];
  let eqRaf = 0, waveRaf = 0;
  let seeking = false;

  const $cover = document.getElementById("player-cover");
  const $artist = document.getElementById("player-artist");
  const $title = document.getElementById("player-title");
  const $badge = document.getElementById("player-badge");
  const $btn = document.getElementById("btn-play");
  const $cur = document.getElementById("time-cur");
  const $dur = document.getElementById("time-dur");
  const $wave = document.getElementById("wave");
  const $eq = document.getElementById("eq");
  const $list = document.getElementById("track-list");
  const waveCtx = $wave ? $wave.getContext("2d") : null;
  const eqCtx = $eq ? $eq.getContext("2d") : null;

  function fmt(t) {
    if (!isFinite(t) || t < 0) return "0:00";
    const s = Math.floor(t % 60);
    const m = Math.floor(t / 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function kindLabel(kind) {
    if (kind === "original") return "Original";
    if (kind === "cover") return "Cover";
    if (kind === "tbd") return "Type TBD";
    return "";
  }

  function badgeClass(kind, placeholder) {
    if (placeholder) return "badge badge-placeholder";
    if (kind === "original") return "badge badge-original";
    if (kind === "cover") return "badge badge-cover";
    if (kind === "tbd") return "badge badge-tbd";
    return "badge";
  }

  function ensureGraph() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    sourceNode = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.75;
    sourceNode.connect(analyser);
    analyser.connect(audioCtx.destination);
  }

  function fallbackPeaks() {
    const n = 200;
    const arr = [];
    for (let i = 0; i < n; i++) {
      const x = i / n;
      arr.push(0.18 + 0.55 * Math.abs(Math.sin(x * Math.PI * 8)) * (0.4 + 0.6 * Math.sin(x * Math.PI)));
    }
    return arr;
  }

  function loadWaveform(track) {
    wavePeaks = fallbackPeaks();
    drawWave();
    if (!track.waveform) return Promise.resolve();
    return fetch(track.waveform)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (j && j.peaks && j.peaks.length) {
          wavePeaks = j.peaks;
          drawWave();
        }
      })
      .catch(function () {});
  }

  function drawWave() {
    if (!waveCtx || !$wave) return;
    const dpr = window.devicePixelRatio || 1;
    const cssW = $wave.clientWidth || 700;
    const cssH = $wave.clientHeight || 88;
    if ($wave.width !== Math.floor(cssW * dpr) || $wave.height !== Math.floor(cssH * dpr)) {
      $wave.width = Math.floor(cssW * dpr);
      $wave.height = Math.floor(cssH * dpr);
    }
    const w = $wave.width, h = $wave.height;
    waveCtx.clearRect(0, 0, w, h);
    const peaks = wavePeaks.length ? wavePeaks : fallbackPeaks();
    const n = peaks.length;
    const gap = Math.max(1, dpr);
    const barW = Math.max(dpr, w / n - gap);
    const progress = (audio.duration && isFinite(audio.duration)) ? (audio.currentTime / audio.duration) : 0;
    const mid = h / 2;
    for (let i = 0; i < n; i++) {
      const x = (i / n) * w;
      const amp = Math.max(0.04, peaks[i]) * (h * 0.46);
      const played = i / n <= progress;
      waveCtx.fillStyle = played ? "#e0a24a" : "rgba(181,154,132,0.42)";
      waveCtx.fillRect(x, mid - amp, barW, amp * 2);
    }
    if (progress > 0) {
      waveCtx.fillStyle = "#f0c078";
      waveCtx.fillRect(progress * w, 8, Math.max(dpr, 2 * dpr), h - 16);
    }
  }

  function tickEq() {
    if (!eqCtx || !$eq) return;
    const dpr = window.devicePixelRatio || 1;
    const cssW = $eq.clientWidth || 320;
    const cssH = $eq.clientHeight || 72;
    if ($eq.width !== Math.floor(cssW * dpr) || $eq.height !== Math.floor(cssH * dpr)) {
      $eq.width = Math.floor(cssW * dpr);
      $eq.height = Math.floor(cssH * dpr);
    }
    const w = $eq.width, h = $eq.height;
    eqCtx.clearRect(0, 0, w, h);
    let left = 0, right = 0;
    if (analyser && !audio.paused) {
      const bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
      let l = 0, r = 0, ln = 0, rn = 0;
      const mid = Math.floor(bins.length * 0.35);
      for (let i = 0; i < bins.length; i++) {
        if (i < mid) { l += bins[i]; ln++; }
        else { r += bins[i]; rn++; }
      }
      left = (ln ? l / ln : 0) / 255;
      right = (rn ? r / rn : 0) / 255;
    }
    function meter(cx, label, value) {
      const radius = Math.min(h * 0.72, w * 0.18);
      eqCtx.save();
      eqCtx.translate(cx, h * 0.86);
      eqCtx.beginPath();
      eqCtx.arc(0, 0, radius, Math.PI, 0);
      eqCtx.strokeStyle = "rgba(196,168,180,0.45)";
      eqCtx.lineWidth = 3 * dpr;
      eqCtx.stroke();
      eqCtx.beginPath();
      eqCtx.arc(0, 0, radius - 6 * dpr, Math.PI, 0);
      eqCtx.strokeStyle = "rgba(224,162,74,0.28)";
      eqCtx.lineWidth = 8 * dpr;
      eqCtx.stroke();
      const ang = Math.PI + Math.max(0, Math.min(1, value)) * Math.PI;
      eqCtx.beginPath();
      eqCtx.moveTo(0, 0);
      eqCtx.lineTo(Math.cos(ang) * (radius - 4 * dpr), Math.sin(ang) * (radius - 4 * dpr));
      eqCtx.strokeStyle = "#f0c078";
      eqCtx.lineWidth = 2.5 * dpr;
      eqCtx.lineCap = "round";
      eqCtx.stroke();
      eqCtx.beginPath();
      eqCtx.arc(0, 0, 3.5 * dpr, 0, Math.PI * 2);
      eqCtx.fillStyle = "#e0a24a";
      eqCtx.fill();
      eqCtx.restore();
      eqCtx.fillStyle = "rgba(196,168,180,0.85)";
      eqCtx.font = "600 " + (10 * dpr) + "px Outfit, system-ui, sans-serif";
      eqCtx.textAlign = "center";
      eqCtx.fillText(label, cx, h - 2 * dpr);
    }
    meter(w * 0.28, "VU L", left);
    meter(w * 0.72, "VU R", right);
  }

  function loop() {
    $cur.textContent = fmt(audio.currentTime || 0);
    if (!seeking) drawWave();
    tickEq();
    if (!audio.paused || seeking) {
      eqRaf = requestAnimationFrame(loop);
    } else {
      eqRaf = 0;
      tickEq();
      drawWave();
    }
  }

  function startLoop() {
    if (!eqRaf) eqRaf = requestAnimationFrame(loop);
  }

  function setBadge(track) {
    $badge.hidden = false;
    $badge.className = "badges player-badges";
    $badge.innerHTML = "";
    const group = kindBadge(track);
    if (!group) {
      $badge.hidden = true;
      return;
    }
    while (group.firstChild) $badge.appendChild(group.firstChild);
  }

  function selectTrack(index, autoplay) {
    const track = tracks[index];
    if (!track) return;
    currentIndex = index;
    $title.textContent = track.title || "Untitled";
    $artist.textContent = track.artist || "Isaac Young";
    $cover.src = track.cover || "";
    $cover.alt = (track.title || "Track") + " cover";
    setBadge(track);
    $dur.textContent = fmt(track.duration || 0);
    $cur.textContent = "0:00";
    Array.prototype.forEach.call($list.querySelectorAll(".track-item"), function (n, i) {
      n.classList.toggle("is-active", i === index);
    });
    loadWaveform(track);
    if (track.placeholder || !track.audio) {
      audio.removeAttribute("src");
      audio.load();
      $btn.disabled = true;
      $btn.classList.remove("is-playing");
      $btn.setAttribute("aria-label", "Play unavailable for placeholder");
      if (document.getElementById("player")) document.getElementById("player").classList.remove("is-playing");
      return;
    }
    $btn.disabled = false;
    $btn.setAttribute("aria-label", "Play");
    if (audio.src !== new URL(track.audio, window.location.href).href) {
      audio.src = track.audio;
    }
    if (autoplay) play();
    else {
      $btn.classList.remove("is-playing");
      if (document.getElementById("player")) document.getElementById("player").classList.remove("is-playing");
    }
  }

  function play() {
    const track = tracks[currentIndex];
    if (!track || !track.audio) return;
    ensureGraph();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    audio.play().then(function () {
      $btn.classList.add("is-playing");
      $btn.setAttribute("aria-label", "Pause");
      if (document.getElementById("player")) document.getElementById("player").classList.add("is-playing");
      startLoop();
    }).catch(function () {});
  }

  function pause() {
    audio.pause();
    $btn.classList.remove("is-playing");
    $btn.setAttribute("aria-label", "Play");
    if (document.getElementById("player")) document.getElementById("player").classList.remove("is-playing");
  }

  function toggle() {
    if ($btn.disabled) return;
    if (audio.paused) play();
    else pause();
  }

  function seekFromEvent(ev) {
    if (!audio.duration || !isFinite(audio.duration) || !tracks[currentIndex] || !tracks[currentIndex].audio) return;
    const rect = $wave.getBoundingClientRect();
    const x = ("touches" in ev ? ev.touches[0].clientX : ev.clientX) - rect.left;
    const ratio = Math.min(1, Math.max(0, x / rect.width));
    audio.currentTime = ratio * audio.duration;
    drawWave();
  }

  function renderTrackList() {
    $list.innerHTML = "";
    tracks.forEach(function (track, i) {
      const li = el("li");
      const btn = el("button", {
        class: "track-item" + (track.placeholder ? " is-placeholder" : ""),
        type: "button"
      });
      btn.appendChild(el("img", { src: track.cover || "", alt: "" }));
      const mid = el("div");
      mid.appendChild(el("div", { class: "ti-title", text: track.title || "Untitled" }));
      const subBits = [];
      if (track.artist) subBits.push(track.artist);
      if (track.placeholder) subBits.push("Placeholder: replace");
      else if (track.kind === "tbd") subBits.push("Type TBD");
      mid.appendChild(el("div", { class: "ti-sub", text: subBits.join(" · ") }));
      btn.appendChild(mid);
      const badges = kindBadge(track) || el("div");
      btn.appendChild(badges);
      btn.appendChild(el("span", { class: "ti-dur", text: track.duration ? fmt(track.duration) : "" }));
      btn.addEventListener("click", function () {
        if (track.placeholder || !track.audio) {
          selectTrack(i, false);
          return;
        }
        if (currentIndex === i && !audio.paused) pause();
        else selectTrack(i, true);
      });
      li.appendChild(btn);
      $list.appendChild(li);
    });
  }

  $btn.addEventListener("click", toggle);
  audio.addEventListener("timeupdate", function () {
    $cur.textContent = fmt(audio.currentTime || 0);
  });
  audio.addEventListener("loadedmetadata", function () {
    if (isFinite(audio.duration)) $dur.textContent = fmt(audio.duration);
  });
  audio.addEventListener("ended", function () {
    $btn.classList.remove("is-playing");
    $btn.setAttribute("aria-label", "Play");
    if (document.getElementById("player")) document.getElementById("player").classList.remove("is-playing");
    const next = tracks.findIndex(function (t, i) { return i > currentIndex && t.audio && !t.placeholder; });
    if (next !== -1) selectTrack(next, true);
    else drawWave();
  });
  audio.addEventListener("play", startLoop);
  audio.addEventListener("pause", function () { drawWave(); tickEq(); });

  if ($wave) {
    $wave.setAttribute("role", "slider");
    $wave.setAttribute("aria-label", "Seek in track");
    $wave.addEventListener("pointerdown", function (ev) {
      seeking = true;
      $wave.setPointerCapture(ev.pointerId);
      seekFromEvent(ev);
    });
    $wave.addEventListener("pointermove", function (ev) {
      if (seeking) seekFromEvent(ev);
    });
    $wave.addEventListener("pointerup", function () { seeking = false; });
    $wave.addEventListener("pointercancel", function () { seeking = false; });
    $wave.addEventListener("keydown", function (ev) {
      if (!audio.duration) return;
      if (ev.key === "ArrowRight") { audio.currentTime = Math.min(audio.duration, audio.currentTime + 5); drawWave(); }
      if (ev.key === "ArrowLeft") { audio.currentTime = Math.max(0, audio.currentTime - 5); drawWave(); }
    });
    $wave.tabIndex = 0;
  }

  window.addEventListener("resize", function () { drawWave(); tickEq(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.code !== "Space") return;
    const tag = (ev.target && ev.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || ev.target === $wave) return;
    ev.preventDefault();
    toggle();
  });

  /* ---------- Boot ---------- */
  mountVideos("band-grid", data.band || []);
  const solos = data.solo || [];
  mountVideos("solo-originals", solos.filter(function (e) { return e.kind === "original"; }));
  mountVideos("solo-covers", solos.filter(function (e) { return e.kind === "cover"; }));
  renderTrackList();
  const firstPlayable = tracks.findIndex(function (t) { return t.audio && !t.placeholder; });
  selectTrack(firstPlayable === -1 ? 0 : firstPlayable, false);
  drawWave();
  tickEq();
})();
