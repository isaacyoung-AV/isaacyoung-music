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
    if (entry.highlight) wrap.appendChild(el("span", { class: "badge badge-highlight", text: "Highlight" }));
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

  function videoCard(entry) {
    const card = el("article", { class: "card" + (entry.placeholder ? " is-placeholder" : "") });
    let mediaEl;
    if (entry.youtubeId) mediaEl = youtubeLite(entry);
    else if (entry.video) mediaEl = fileVideo(entry);
    else mediaEl = placeholderMedia(entry);
    card.appendChild(mediaEl);
    const body = el("div", { class: "card-body" });
    const badges = kindBadge(entry);
    if (badges) body.appendChild(badges);
    body.appendChild(el("h3", { text: entry.title || "Untitled" }));
    if (entry.description) body.appendChild(el("p", { text: entry.description }));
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

  /* ---------- Shared audio for original cards ---------- */
  const audio = new Audio();
  audio.preload = "metadata";
  let currentEntry = null;
  let currentCard = null;
  const audioCards = [];

  function pausePageVideos() {
    document.querySelectorAll("video").forEach(function (v) {
      try { v.pause(); } catch (e) {}
    });
  }

  function syncCardUI() {
    const playing = currentEntry && !audio.paused && !audio.ended;
    audioCards.forEach(function (item) {
      const on = playing && item.entry === currentEntry;
      item.card.classList.toggle("is-playing", on);
      const btn = item.card.querySelector(".audio-play");
      if (btn) btn.setAttribute("aria-label", (on ? "Pause " : "Play ") + (item.entry.title || "track"));
      const fill = item.card.querySelector(".audio-progress-fill");
      const cur = item.card.querySelector(".audio-time-cur");
      const durEl = item.card.querySelector(".audio-time-dur");
      const duration = (item.entry === currentEntry && isFinite(audio.duration) && audio.duration)
        ? audio.duration
        : (item.entry.duration || 0);
      const current = (item.entry === currentEntry) ? (audio.currentTime || 0) : 0;
      if (fill) fill.style.width = duration ? (Math.min(100, (current / duration) * 100).toFixed(2) + "%") : "0%";
      if (cur) cur.textContent = fmt(current);
      if (durEl) durEl.textContent = fmt(duration);
    });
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
      currentCard = card;
      audio.src = entry.audio;
    }
    audio.play().catch(function () {});
  }

  function toggleEntry(entry, card) {
    if (currentEntry === entry && !audio.paused) pauseAudio();
    else playEntry(entry, card);
  }

  function seekFromEvent(entry, ev, bar) {
    if (currentEntry !== entry) {
      playEntry(entry, ev.currentTarget.closest(".audio-card"));
    }
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
    const apply = function () {
      if (isFinite(audio.duration) && audio.duration) {
        audio.currentTime = ratio * audio.duration;
        syncCardUI();
      }
    };
    if (isFinite(audio.duration) && audio.duration) apply();
    else audio.addEventListener("loadedmetadata", apply, { once: true });
  }

  function audioCard(entry) {
    const card = el("article", { class: "card audio-card" + (entry.placeholder ? " is-placeholder" : "") });
    const media = el("div", { class: "media audio-media" });
    const platter = el("div", { class: "card-platter", "aria-hidden": "true" });
    const vinyl = el("div", { class: "vinyl" });
    vinyl.appendChild(el("span", { class: "vinyl-grooves" }));
    if (entry.cover) {
      vinyl.appendChild(el("img", { class: "cover-label", src: entry.cover, alt: "" }));
    }
    vinyl.appendChild(el("span", { class: "vinyl-spindle" }));
    platter.appendChild(vinyl);
    media.appendChild(platter);

    const playBtn = el("button", {
      class: "audio-play",
      type: "button",
      "aria-label": "Play " + (entry.title || "track")
    });
    playBtn.appendChild(el("span", { class: "play-orb" }, PLAY_SVG + PAUSE_SVG));
    playBtn.addEventListener("click", function () {
      toggleEntry(entry, card);
    });
    media.appendChild(playBtn);

    const timeline = el("div", { class: "audio-timeline" });
    const cur = el("span", { class: "audio-time audio-time-cur", text: "0:00" });
    const bar = el("div", { class: "audio-progress", role: "slider", "aria-label": "Seek in " + (entry.title || "track"), tabindex: "0" });
    const fill = el("span", { class: "audio-progress-fill" });
    bar.appendChild(fill);
    const durEl = el("span", { class: "audio-time audio-time-dur", text: fmt(entry.duration || 0) });
    timeline.appendChild(cur);
    timeline.appendChild(bar);
    timeline.appendChild(durEl);
    bar.addEventListener("pointerdown", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      seekFromEvent(entry, ev, bar);
    });
    bar.addEventListener("keydown", function (ev) {
      if (currentEntry !== entry) playEntry(entry, card);
      if (!audio.duration) return;
      if (ev.key === "ArrowRight") { audio.currentTime = Math.min(audio.duration, (audio.currentTime || 0) + 5); syncCardUI(); }
      if (ev.key === "ArrowLeft") { audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5); syncCardUI(); }
    });
    media.appendChild(timeline);
    card.appendChild(media);

    const body = el("div", { class: "card-body" });
    const badges = kindBadge(entry);
    if (badges) body.appendChild(badges);
    if (entry.artist) body.appendChild(el("p", { class: "card-artist", text: entry.artist }));
    body.appendChild(el("h3", { text: entry.title || "Untitled" }));
    if (entry.description) body.appendChild(el("p", { text: entry.description }));
    card.appendChild(body);

    audioCards.push({ entry: entry, card: card });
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
    audio.currentTime = 0;
    syncCardUI();
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.code !== "Space") return;
    const tag = (ev.target && ev.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || (ev.target && ev.target.getAttribute("role") === "slider")) return;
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

  mountCards("band-grid", data.band || []);
  mountCards("originals-grid", originals);
  mountCards("covers-grid", covers);
})();
