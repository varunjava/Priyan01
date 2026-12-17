/*
  =====================================================================
  PRIYAN — SCRIPT FILE
  ---------------------------------------------------------------------
  This file reads everything from config.js and builds the website.
  You normally do NOT need to edit this file.
  - Text, photos, songs and videos are all set in config.js.
  - Only change this file if you want to change how the site behaves.
  =====================================================================
*/

(function () {
  "use strict";

  /* ---------------------------------------------------------------
     SETUP AND CONSTANTS
     --------------------------------------------------------------- */

  const CONFIG = window.PRIYAN_CONFIG;

  if (!CONFIG) {
    console.error("config.js did not load. Check that config.js is in the same folder as index.html.");
    return;
  }

  const LIST_STORAGE_KEY = "priyan-my-list";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Icon shapes used by the viewer buttons (change the path, not the id)
  const PATHS = {
    play: "M8 5v14l11-7z",
    pause: "M7 5h4v14H7zM13 5h4v14h-4z",
    volumeOn: "M4 9h4l5-4v14l-5-4H4z",
    volumeOff: "M4 9h4l5-4v14l-5-4H4zM16 9l6 6M22 9l-6 6",
    listAdd: "M12 5v14M5 12h14",
    listCheck: "M5 12.5l4.5 4.5L19 7.5"
  };

  // Icons for the navigation bar. The names must match "icon" in config.js
  const NAV_ICONS = {
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 9"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'
  };

  const CLOSE_MARKUP = '<path d="M6 6l12 12M18 6L6 18"/>';

  /* ---------------------------------------------------------------
     SHARED STATE
     --------------------------------------------------------------- */

  const state = {
    photoIndex: 0,          // which photo is open in the viewer
    overlay: null,          // "photo", "video" or null
    lastFocus: null,        // element to focus again when a viewer closes
    savedKeys: [],          // My List items, like "photo:photo-01"
    storageAvailable: true, // becomes false if localStorage is blocked
    videoPlayer: null,      // the full-screen video overlay, if open
    toast: null,
    toastTimer: null,
    entering: false
  };

  /* ---------------------------------------------------------------
     SMALL HELPERS
     --------------------------------------------------------------- */

  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeIcon(markup) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = markup;
    return svg;
  }

  function applyStyles(node, styles) {
    Object.assign(node.style, styles);
  }

  function setText(id, value) {
    const node = $(id);
    if (node) node.textContent = value || "";
  }

  function lockBody() {
    document.body.style.overflow = "hidden";
  }

  function unlockBody() {
    document.body.style.overflow = "";
  }

  function restoreFocus() {
    const target = state.lastFocus;
    state.lastFocus = null;
    if (target && document.contains(target) && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  function showToast(message) {
    if (!message) return;
    if (!state.toast) {
      state.toast = el("div", "toast");
      state.toast.setAttribute("role", "status");
      state.toast.setAttribute("aria-live", "polite");
      document.body.append(state.toast);
    }
    state.toast.textContent = message;
    state.toast.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      state.toast.classList.remove("is-visible");
    }, 2800);
  }

  function setStatus(message) {
    ui.viewerStatus.textContent = message || "";
  }

  /* ---------------------------------------------------------------
     CACHED PAGE ELEMENTS
     --------------------------------------------------------------- */

  const ui = {
    profileScreen: $("profile-screen"),
    profileScreenTitle: $("profile-screen-title"),
    profileCard: $("profile-card"),
    profileImage: $("profile-image"),
    profileName: $("profile-name"),
    profileSubtitle: $("profile-subtitle"),
    profileEnter: $("profile-enter"),

    app: $("app"),
    topbar: document.querySelector(".topbar"),
    brandName: $("brand-name"),
    topNav: $("top-nav"),
    switchProfileBtn: $("switch-profile-btn"),

    heroBg: $("hero-bg"),
    heroPrimary: $("hero-primary"),
    heroSecondary: $("hero-secondary"),

    photoRow: $("photo-row"),
    videoRow: $("video-row"),
    mylistGrid: $("mylist-grid"),
    mylistEmpty: $("mylist-empty"),
    clearList: $("clear-list"),
    specialMessages: $("special-messages"),

    footerNav: $("footer-nav"),
    bottomNav: $("bottom-nav"),

    viewer: $("viewer"),
    viewerCounter: $("viewer-counter"),
    viewerClose: $("viewer-close"),
    viewerStage: $("viewer-stage"),
    viewerPrev: $("viewer-prev"),
    viewerNext: $("viewer-next"),
    viewerImg: $("viewer-img"),
    viewerMissing: $("viewer-missing"),
    viewerTitle: $("viewer-title"),
    viewerCaption: $("viewer-caption"),
    viewerNowLabel: $("viewer-now-label"),
    viewerSongTitle: $("viewer-song-title"),
    viewerSongArtist: $("viewer-song-artist"),
    viewerPlay: $("viewer-play"),
    viewerPlayIcon: $("viewer-play-icon"),
    viewerMute: $("viewer-mute"),
    viewerMuteIcon: $("viewer-mute-icon"),
    viewerList: $("viewer-list"),
    viewerListIcon: $("viewer-list-icon"),
    viewerHint: $("viewer-hint"),
    viewerStatus: $("viewer-status"),

    player: $("player")
  };

  /* ---------------------------------------------------------------
     FILL THE PAGE FROM CONFIG.JS
     --------------------------------------------------------------- */

  function fillStaticText() {
    document.title = CONFIG.site.pageTitle;

    // Profile screen
    ui.profileScreenTitle.textContent = CONFIG.profile.screenTitle;
    ui.profileImage.src = CONFIG.profile.image;
    ui.profileImage.alt = CONFIG.profile.name;
    ui.profileImage.onerror = function () {
      ui.profileImage.hidden = true;
    };
    ui.profileName.textContent = CONFIG.profile.name;
    ui.profileSubtitle.textContent = CONFIG.profile.subtitle;
    ui.profileEnter.textContent = CONFIG.profile.enterLabel;

    // Top bar
    ui.brandName.textContent = CONFIG.site.name;
    ui.switchProfileBtn.textContent = CONFIG.buttons.switchProfile;

    // Hero
    const hero = CONFIG.hero;
    setText("hero-badge", hero.badge);
    setText("hero-title", hero.title);
    setText("hero-description", hero.description);
    ui.heroBg.src = hero.backgroundImage;
    ui.heroBg.onerror = function () {
      ui.heroBg.hidden = true;
    };
    ui.heroPrimary.textContent = hero.primaryButtonLabel;
    ui.heroPrimary.href = "#" + hero.primaryButtonTarget;
    ui.heroSecondary.textContent = hero.secondaryButtonLabel;
    ui.heroSecondary.href = "#" + hero.secondaryButtonTarget;

    // Section headings
    const rows = CONFIG.rows;
    setText("photos-title", rows.photosTitle);
    setText("photos-subtitle", rows.photosSubtitle);
    setText("videos-title", rows.videosTitle);
    setText("videos-subtitle", rows.videosSubtitle);
    setText("mylist-title", rows.myListTitle);
    setText("mylist-subtitle", CONFIG.myList.pageSubtitle);
    ui.mylistEmpty.textContent = CONFIG.myList.emptyTitle + ". " + CONFIG.myList.emptyText;
    ui.clearList.textContent = CONFIG.myList.clearButtonLabel;

    // Special section
    setText("special-title", CONFIG.special.pageTitle);
    setText("special-subtitle", CONFIG.special.pageSubtitle);

    // Footer
    setText("footer-brand", CONFIG.site.name);
    setText("footer-text", CONFIG.site.footerText);
    setText("footer-copyright", "© " + CONFIG.site.year + " " + CONFIG.footer.copyrightLine);

    // Viewer labels
    ui.viewerClose.setAttribute("aria-label", CONFIG.viewer.closeLabel);
    ui.viewerPrev.setAttribute("aria-label", CONFIG.viewer.previousLabel);
    ui.viewerNext.setAttribute("aria-label", CONFIG.viewer.nextLabel);
    ui.viewerNowLabel.textContent = CONFIG.viewer.nowPlayingLabel;
    ui.viewerHint.textContent = CONFIG.viewer.tapToPlayHint;
  }

  function buildNavigation() {
    CONFIG.navigation.forEach(function (item) {
      const href = "#" + item.id;

      // Desktop top bar link
      const topLink = el("a", "nav-link", item.label);
      topLink.href = href;
      topLink.dataset.navId = item.id;
      ui.topNav.append(topLink);

      // Mobile bottom bar link
      const bottomLink = el("a", "bottom-link");
      bottomLink.href = href;
      bottomLink.dataset.navId = item.id;
      bottomLink.append(makeIcon(NAV_ICONS[item.icon] || ""), el("span", null, item.label));
      ui.bottomNav.append(bottomLink);

      // Footer link
      const footLink = el("a", null, item.label);
      footLink.href = href;
      ui.footerNav.append(footLink);
    });

    ui.footerNav.setAttribute("aria-label", CONFIG.footer.navigationTitle);
  }

  function buildSpecialCards() {
    const cards = CONFIG.special.messages.map(function (message) {
      const card = el("article", "special-card");
      card.append(
        el("span", "special-card-accent"),
        el("h3", "special-title", message.title),
        el("p", "special-text", message.text)
      );
      return card;
    });
    ui.specialMessages.replaceChildren(...cards);
  }

  /* ---------------------------------------------------------------
     LOOKUP HELPERS
     --------------------------------------------------------------- */

  function findSong(songId) {
    return CONFIG.songs.find(function (song) {
      return song.id === songId;
    }) || null;
  }

  function photoKey(id) {
    return "photo:" + id;
  }

  function videoKey(id) {
    return "video:" + id;
  }

  function parseKey(key) {
    const split = key.indexOf(":");
    if (split < 0) return null;
    return { type: key.slice(0, split), id: key.slice(split + 1) };
  }

  /* ---------------------------------------------------------------
     MY LIST (saved with localStorage, no backend)
     --------------------------------------------------------------- */

  function loadSavedKeys() {
    try {
      const raw = window.localStorage.getItem(LIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(function (key) {
        return typeof key === "string";
      }) : [];
    } catch (err) {
      state.storageAvailable = false;
      return [];
    }
  }

  function persistSavedKeys() {
    try {
      window.localStorage.setItem(LIST_STORAGE_KEY, JSON.stringify(state.savedKeys));
    } catch (err) {
      if (state.storageAvailable) {
        state.storageAvailable = false;
        showToast(CONFIG.messages.storageUnavailable);
      }
    }
  }

  function isSaved(key) {
    return state.savedKeys.indexOf(key) > -1;
  }

  function toggleSaved(key) {
    const index = state.savedKeys.indexOf(key);
    if (index > -1) {
      state.savedKeys.splice(index, 1);
    } else {
      state.savedKeys.push(key);
    }
    persistSavedKeys();
    refreshSaveButtons();
    renderMyList();
    updateViewerControls();
  }

  function updateSaveButton(button) {
    const saved = isSaved(button.dataset.saveKey);
    button.classList.toggle("is-saved", saved);
    button.setAttribute("aria-label", saved ? CONFIG.viewer.removeFromListLabel : CONFIG.viewer.addToListLabel);
    button.title = saved ? CONFIG.viewer.removeFromListLabel : CONFIG.viewer.addToListLabel;
    const path = button.querySelector("path");
    if (path) path.setAttribute("d", saved ? PATHS.listCheck : PATHS.listAdd);
  }

  function refreshSaveButtons() {
    document.querySelectorAll(".save-btn[data-save-key]").forEach(updateSaveButton);
  }

  function createSaveButton(key) {
    const button = el("button", "save-btn");
    button.type = "button";
    button.dataset.saveKey = key;

    const icon = makeIcon('<path d="' + PATHS.listAdd + '"/>');
    button.append(icon);

    button.addEventListener("click", function (event) {
      event.stopPropagation();
      toggleSaved(key);
    });

    updateSaveButton(button);
    return button;
  }

  function renderMyList() {
    const cards = [];

    state.savedKeys.forEach(function (key) {
      const parsed = parseKey(key);
      if (!parsed) return;

      if (parsed.type === "photo") {
        const index = CONFIG.photos.findIndex(function (photo) {
          return photo.id === parsed.id;
        });
        if (index > -1) cards.push(buildPhotoCard(CONFIG.photos[index], index));
      }

      if (parsed.type === "video") {
        const video = CONFIG.videos.find(function (item) {
          return item.id === parsed.id;
        });
        if (video) cards.push(buildVideoCard(video));
      }
    });

    ui.mylistGrid.replaceChildren(...cards);
    ui.mylistEmpty.hidden = cards.length > 0;
    ui.clearList.hidden = cards.length === 0;
  }

  function bindMyListButtons() {
    ui.clearList.addEventListener("click", function () {
      if (!state.savedKeys.length) return;
      if (!window.confirm(CONFIG.myList.clearConfirmText)) return;

      state.savedKeys = [];
      persistSavedKeys();
      refreshSaveButtons();
      renderMyList();
      updateViewerControls();
    });
  }

  /* ---------------------------------------------------------------
     CARD BUILDERS (photos and videos on the homepage and My List)
     --------------------------------------------------------------- */

  function makeEmptyThumb(text) {
    return el("div", "card-thumb-empty", text);
  }

  function makeThumb(src, alt, missingText) {
    const thumb = el("div", "card-thumb");
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = alt;
    img.onerror = function () {
      img.replaceWith(makeEmptyThumb(missingText));
    };
    img.src = src;
    thumb.append(img);
    return thumb;
  }

  function makeOpenButton(label, onOpen) {
    const open = el("button", "card-open");
    open.type = "button";
    open.setAttribute("aria-label", label);
    applyStyles(open, {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      padding: "0",
      textAlign: "left",
      color: "inherit"
    });
    open.addEventListener("click", onOpen);
    return open;
  }

  function buildPhotoCard(photo, index) {
    const card = el("div", "photo-card");
    card.setAttribute("role", "listitem");

    const open = makeOpenButton(photo.title, function () {
      openViewer(index);
    });

    const thumb = makeThumb(photo.image, photo.title, CONFIG.messages.photoMissing);
    const overlay = el("span", "card-play-overlay");
    overlay.append(el("span", null, "▶"));
    thumb.append(overlay);

    const body = el("div", "card-body");
    body.append(
      el("h4", "card-title", photo.title),
      el("p", "card-meta", photo.caption)
    );

    open.append(thumb, body);
    card.append(open, createSaveButton(photoKey(photo.id)));
    return card;
  }

  function buildVideoCard(video) {
    const isReady = video.status === "ready";

    const card = el("div", isReady ? "video-card" : "video-card is-coming");
    card.setAttribute("role", "listitem");

    const open = makeOpenButton(video.title, function () {
      if (isReady) {
        openVideoPlayer(video);
      } else {
        showToast(video.comingSoonText);
      }
    });

    const thumb = el("div", "card-thumb");

    if (isReady) {
      const videoEl = document.createElement("video");
      videoEl.src = video.file;
      videoEl.preload = "metadata";
      videoEl.muted = true;
      videoEl.playsInline = true;
      applyStyles(videoEl, {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block"
      });
      videoEl.addEventListener("error", function () {
        videoEl.replaceWith(makeEmptyThumb(CONFIG.messages.videoMissing));
      });
      thumb.append(videoEl);

      const overlay = el("span", "card-play-overlay");
      overlay.append(el("span", null, "▶"));
      thumb.append(overlay);
    } else {
      thumb.append(makeEmptyThumb(video.title));
      thumb.append(el("span", "card-badge card-badge-coming", video.comingSoonText));
    }

    const body = el("div", "card-body");
    body.append(
      el("h4", "card-title", video.title),
      el("p", "card-meta", video.description)
    );

    open.append(thumb, body);
    card.append(open, createSaveButton(videoKey(video.id)));
    return card;
  }

  function renderHomeRows() {
    ui.photoRow.replaceChildren(...CONFIG.photos.map(function (photo, index) {
      return buildPhotoCard(photo, index);
    }));
    ui.videoRow.replaceChildren(...CONFIG.videos.map(function (video) {
      return buildVideoCard(video);
    }));
  }

  /* ---------------------------------------------------------------
     PHOTO VIEWER (photo + its assigned song)
     --------------------------------------------------------------- */

  const player = ui.player;

  function setViewerImage(photo) {
    ui.viewerMissing.hidden = true;
    ui.viewerImg.hidden = false;
    ui.viewerImg.alt = photo.title;

    ui.viewerImg.onerror = function () {
      ui.viewerImg.hidden = true;
      ui.viewerMissing.hidden = false;
      ui.viewerMissing.textContent = CONFIG.messages.photoMissing;
    };

    ui.viewerImg.src = photo.image;

    // Restart the entrance animation each time a photo changes
    ui.viewerImg.classList.remove("is-entering");
    void ui.viewerImg.offsetWidth;
    ui.viewerImg.classList.add("is-entering");
  }

  // Sets the audio source for this photo's song. Returns the song, or null.
  function prepareSong(photo) {
    const song = findSong(photo.songId);

    if (!song) {
      player.pause();
      player.removeAttribute("src");
      player.load();
      delete player.dataset.songId;
      setStatus(CONFIG.messages.audioMissing);
      return null;
    }

    if (player.dataset.songId !== song.id || player.error) {
      player.dataset.songId = song.id;
      player.src = song.file;
    }

    return song;
  }

  function handlePlayError(err) {
    if (err && err.name === "AbortError") return;

    if (err && err.name === "NotAllowedError") {
      // Browser blocked autoplay. The user needs to tap play once.
      showToast(CONFIG.messages.audioBlocked);
    } else {
      setStatus(CONFIG.messages.audioMissing);
    }
    updateViewerControls();
  }

  function playCurrentSong() {
    if (!player.getAttribute("src")) {
      setStatus(CONFIG.messages.audioMissing);
      return;
    }

    const attempt = player.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(handlePlayError);
    }
  }

  function togglePlayback() {
    if (!player.paused) {
      player.pause();
    } else {
      playCurrentSong();
    }
  }

  function toggleMute() {
    player.muted = !player.muted;
    updateViewerControls();
  }

  function updateViewerControls() {
    const playing = !player.paused;

    ui.viewerPlayIcon.setAttribute("d", playing ? PATHS.pause : PATHS.play);
    ui.viewerPlay.setAttribute("aria-label", playing ? CONFIG.viewer.pauseLabel : CONFIG.viewer.playLabel);
    ui.viewerHint.hidden = playing;

    ui.viewerMuteIcon.setAttribute("d", player.muted ? PATHS.volumeOff : PATHS.volumeOn);
    ui.viewerMute.setAttribute("aria-label", player.muted ? CONFIG.viewer.unmuteLabel : CONFIG.viewer.muteLabel);

    const photo = CONFIG.photos[state.photoIndex];
    const saved = photo ? isSaved(photoKey(photo.id)) : false;
    ui.viewerListIcon.setAttribute("d", saved ? PATHS.listCheck : PATHS.listAdd);
    ui.viewerList.setAttribute("aria-label", saved ? CONFIG.viewer.removeFromListLabel : CONFIG.viewer.addToListLabel);
    ui.viewerList.classList.toggle("is-on", saved);
  }

  function renderViewer(index, autoplay) {
    const photo = CONFIG.photos[index];
    if (!photo) return;

    ui.viewerCounter.textContent = (index + 1) + CONFIG.viewer.counterSeparator + CONFIG.photos.length;
    ui.viewerTitle.textContent = photo.title;
    ui.viewerCaption.textContent = photo.caption;
    setViewerImage(photo);

    const song = prepareSong(photo);
    ui.viewerSongTitle.textContent = song ? song.title : "";
    ui.viewerSongArtist.textContent = song ? song.artist : "";

    setStatus("");
    updateViewerControls();

    if (autoplay && song) {
      playCurrentSong();
    }
  }

  function openViewer(index) {
    if (state.overlay) return;

    state.lastFocus = document.activeElement;
    state.photoIndex = index;
    state.overlay = "photo";

    ui.viewer.hidden = false;
    ui.app.inert = true;
    lockBody();

    renderViewer(index, true);
    ui.viewerClose.focus({ preventScroll: true });
  }

  function closeViewer() {
    if (state.overlay !== "photo") return;

    player.pause();
    ui.viewer.hidden = true;
    ui.app.inert = false;
    state.overlay = null;
    unlockBody();
    restoreFocus();
  }

  function stepPhoto(direction) {
    const total = CONFIG.photos.length;
    state.photoIndex = (state.photoIndex + direction + total) % total;
    renderViewer(state.photoIndex, true);
  }

  function bindViewer() {
    ui.viewerClose.addEventListener("click", closeViewer);
    ui.viewerPrev.addEventListener("click", function () {
      stepPhoto(-1);
    });
    ui.viewerNext.addEventListener("click", function () {
      stepPhoto(1);
    });
    ui.viewerPlay.addEventListener("click", togglePlayback);
    ui.viewerMute.addEventListener("click", toggleMute);
    ui.viewerList.addEventListener("click", function () {
      const photo = CONFIG.photos[state.photoIndex];
      if (photo) toggleSaved(photoKey(photo.id));
    });

    bindSwipe(ui.viewerStage);
  }

  // Swipe left or right on the photo to move to the next or previous one
  function bindSwipe(stage) {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    let dragging = false;

    function resetDrag() {
      ui.viewerImg.classList.remove("is-dragging");
      ui.viewerImg.style.transform = "";
      dragging = false;
    }

    stage.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      tracking = true;
      dragging = false;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });

    stage.addEventListener("touchmove", function (event) {
      if (!tracking) return;
      const dx = event.touches[0].clientX - startX;
      const dy = event.touches[0].clientY - startY;

      if (!dragging && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        dragging = true;
      }

      if (dragging) {
        ui.viewerImg.classList.add("is-dragging");
        ui.viewerImg.style.transform = "translateX(" + (dx * 0.35) + "px)";
      }
    }, { passive: true });

    stage.addEventListener("touchend", function (event) {
      if (!tracking) return;
      tracking = false;

      const endX = event.changedTouches[0].clientX;
      const dx = endX - startX;
      const wasDragging = dragging;
      resetDrag();

      if (wasDragging && Math.abs(dx) > 50) {
        stepPhoto(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    stage.addEventListener("touchcancel", function () {
      tracking = false;
      resetDrag();
    }, { passive: true });
  }

  function bindPlayer() {
    player.addEventListener("play", updateViewerControls);
    player.addEventListener("pause", updateViewerControls);
    player.addEventListener("ended", updateViewerControls);
    player.addEventListener("volumechange", updateViewerControls);

    player.addEventListener("error", function () {
      // Only report errors when a song file was actually requested
      if (!player.getAttribute("src")) return;
      setStatus(CONFIG.messages.audioMissing);
      showToast(CONFIG.messages.audioMissing);
    });
  }

  /* ---------------------------------------------------------------
     VIDEO PLAYER (opens when a ready video card is tapped)
     --------------------------------------------------------------- */

  function openVideoPlayer(video) {
    if (state.overlay) return;

    state.lastFocus = document.activeElement;

    const overlay = el("div", "viewer");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", video.title);

    const top = el("div", "viewer-top");
    top.append(el("span", "viewer-counter", video.title));

    const closeBtn = el("button", "icon-btn");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", CONFIG.viewer.closeLabel);
    closeBtn.append(makeIcon(CLOSE_MARKUP));
    closeBtn.addEventListener("click", closeVideoPlayer);
    top.append(closeBtn);

    const stage = el("div", "viewer-stage");
    const videoEl = document.createElement("video");
    videoEl.className = "viewer-img";
    videoEl.controls = true;
    videoEl.playsInline = true;
    videoEl.preload = "auto";
    videoEl.src = video.file;
    videoEl.addEventListener("error", function () {
      showToast(CONFIG.messages.videoMissing);
      closeVideoPlayer();
    });
    stage.append(videoEl);

    overlay.append(top, stage);
    document.body.append(overlay);

    state.videoPlayer = { overlay: overlay, videoEl: videoEl };
    state.overlay = "video";
    ui.app.inert = true;
    lockBody();
    closeBtn.focus({ preventScroll: true });

    const attempt = videoEl.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(function () {
        // The user can press play on the video controls
      });
    }
  }

  function closeVideoPlayer() {
    if (!state.videoPlayer) return;

    const current = state.videoPlayer;
    current.videoEl.pause();
    current.videoEl.removeAttribute("src");
    current.videoEl.load();
    current.overlay.remove();

    state.videoPlayer = null;
    state.overlay = null;
    ui.app.inert = false;
    unlockBody();
    restoreFocus();
  }

  /* ---------------------------------------------------------------
     PROFILE SCREEN AND SWITCHING PROFILE
     --------------------------------------------------------------- */

  function enterSite() {
    if (state.entering) return;
    state.entering = true;

    ui.profileScreen.classList.add("is-leaving");

    setTimeout(function () {
      ui.profileScreen.hidden = true;
      ui.app.hidden = false;
      state.entering = false;

      // If the link had a section in it (for example #photos), go there now
      if (window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }, 380);
  }

  function switchProfile() {
    closeViewer();
    closeVideoPlayer();
    player.pause();

    ui.app.hidden = true;
    ui.profileScreen.classList.remove("is-leaving");
    ui.profileScreen.hidden = false;
    window.scrollTo(0, 0);
    ui.profileCard.focus({ preventScroll: true });
  }

  function bindProfile() {
    ui.profileCard.addEventListener("click", enterSite);
    ui.switchProfileBtn.addEventListener("click", switchProfile);
  }

  /* ---------------------------------------------------------------
     SCROLL STATE AND ACTIVE NAV HIGHLIGHT
     --------------------------------------------------------------- */

  function setActiveNav(sectionId) {
    document.querySelectorAll("[data-nav-id]").forEach(function (link) {
      link.classList.toggle("is-active", link.dataset.navId === sectionId);
    });
  }

  function bindSectionObserver() {
    if (!("IntersectionObserver" in window)) return;

    const sections = CONFIG.navigation
      .map(function (item) {
        return document.getElementById(item.id);
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function bindScrollState() {
    window.addEventListener("scroll", function () {
      ui.topbar.classList.toggle("is-scrolled", window.scrollY > 10);
    }, { passive: true });
  }

  /* ---------------------------------------------------------------
     KEYBOARD SUPPORT
     --------------------------------------------------------------- */

  function isTypingOrButton(target) {
    return !!(target && target.closest && target.closest("button, a, input, textarea, select"));
  }

  function bindKeyboard() {
    document.addEventListener("keydown", function (event) {
      if (state.overlay === "video") {
        if (event.key === "Escape") closeVideoPlayer();
        return;
      }

      if (state.overlay !== "photo") return;

      if (event.key === "Escape") {
        closeViewer();
      } else if (event.key === "ArrowLeft") {
        stepPhoto(-1);
      } else if (event.key === "ArrowRight") {
        stepPhoto(1);
      } else if (event.key === " " && !isTypingOrButton(event.target)) {
        event.preventDefault();
        togglePlayback();
      }
    });
  }

  /* ---------------------------------------------------------------
     START THE SITE
     --------------------------------------------------------------- */

  function init() {
    fillStaticText();
    buildNavigation();
    buildSpecialCards();

    state.savedKeys = loadSavedKeys();
    renderHomeRows();
    renderMyList();

    bindProfile();
    bindMyListButtons();
    bindViewer();
    bindPlayer();
    bindKeyboard();
    bindScrollState();
    bindSectionObserver();
    updateViewerControls();
  }

  init();
})();
