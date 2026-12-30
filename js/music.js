(function (App) {
  'use strict';

  /* ==========================================================================
     DAFTAR LIRIK PER KATA (KARAOKE SYNC) — "About You — The 1975" (0:59)
     Mendukung FOTO maupun VIDEO (.mp4 / .webm / .mov) per slide!
     ========================================================================== */
  const DEFAULT_DURATION = 59;
  const DEFAULT_AUDIO_SRC = 'audio/about-you.mp3';
  const DEFAULT_ALBUM_COVER_SRC = 'images/about-you-cover.jpg';
  const MUSIC_MEDIA_KEY = 'abel_lidya_music_photos_v1';

  const LYRIC_SLIDES = [
    {
      startTime: 0.0,
      endTime: 4.9,
      animationType: 'slide-right',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-right',
      image: 'images/moments/foto-04.jpg',
      words: [
        { text: 'Do', time: 0.45 },
        { text: 'you', time: 0.75 },
        { text: 'think', time: 1.05 },
        { text: 'I', time: 1.65 },
        { text: 'have', time: 1.95 },
        { text: 'forgotten?', time: 2.35 }
      ]
    },
    {
      startTime: 4.9,
      endTime: 9.9,
      animationType: 'slide-up',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-left',
      image: 'images/moments/foto-06.jpg',
      words: [
        { text: 'Do', time: 5.35 },
        { text: 'you', time: 5.65 },
        { text: 'think', time: 5.95 },
        { text: 'I', time: 6.55 },
        { text: 'have', time: 6.85 },
        { text: 'forgotten?', time: 7.25 }
      ]
    },
    {
      startTime: 9.9,
      endTime: 14.9,
      animationType: 'slide-left',
      cardIn: 'card-in-br',
      cardOut: 'card-out-tr',
      image: 'images/moments/foto-01.jpg',
      words: [
        { text: 'Do', time: 10.35 },
        { text: 'you', time: 10.65 },
        { text: 'think', time: 10.95 },
        { text: 'I', time: 11.55 },
        { text: 'have', time: 11.85 },
        { text: 'forgotten', time: 12.25 }
      ]
    },
    {
      startTime: 14.9,
      endTime: 20.5,
      animationType: 'cinematic-zoom',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-tl',
      videoSrc: 'videos/video-1.mp4',
      image: 'images/moments/foto-05.jpg',
      words: [
        { text: 'About', time: 15.1 },
        { text: 'you...', time: 15.85 }
      ]
    },
    {
      startTime: 20.5,
      endTime: 25.5,
      animationType: 'slide-left',
      cardIn: 'card-in-br',
      cardOut: 'card-out-right',
      image: 'images/moments/foto-07.jpg',
      words: [
        { text: 'There', time: 20.7 },
        { text: 'was', time: 20.95 },
        { text: 'something', time: 21.2 },
        { text: "'bout", time: 21.7 },
        { text: 'you', time: 22.05 },
        { text: 'that', time: 22.55 },
        { text: 'now', time: 22.9 },
        { text: 'I', time: 23.35 },
        { text: "can't", time: 23.65 },
        { text: 'remember', time: 24.05 }
      ]
    },
    {
      startTime: 25.5,
      endTime: 30.5,
      animationType: 'slide-down',
      cardIn: 'card-in-tl',
      cardOut: 'card-out-left',
      image: 'images/moments/foto-08.jpg',
      words: [
        { text: "It's", time: 25.75 },
        { text: 'the', time: 26.0 },
        { text: 'same', time: 26.25 },
        { text: 'damn', time: 26.7 },
        { text: 'thing', time: 27.1 },
        { text: 'that', time: 27.6 },
        { text: 'made', time: 27.95 },
        { text: 'my', time: 28.35 },
        { text: 'heart', time: 28.65 },
        { text: 'surrender', time: 29.15 }
      ]
    },
    {
      startTime: 30.5,
      endTime: 33.1,
      animationType: 'slide-left',
      cardIn: 'card-in-br',
      cardOut: 'card-out-right',
      videoSrc: 'videos/video-2.mp4',
      image: 'images/moments/foto-09.jpg',
      words: [
        { text: 'And', time: 30.65 },
        { text: 'I', time: 30.9 },
        { text: 'miss', time: 31.15 },
        { text: 'you', time: 31.55 },
        { text: 'on', time: 31.95 },
        { text: 'a', time: 32.2 },
        { text: 'train,', time: 32.45 }
      ]
    },
    {
      startTime: 33.1,
      endTime: 36.1,
      animationType: 'slide-right',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-left',
      image: 'images/moments/foto-12.jpg',
      words: [
        { text: 'I', time: 33.3 },
        { text: 'miss', time: 33.6 },
        { text: 'you', time: 34.0 },
        { text: 'in', time: 34.4 },
        { text: 'the', time: 34.65 },
        { text: 'morning', time: 34.95 }
      ]
    },
    {
      startTime: 36.1,
      endTime: 39.7,
      animationType: 'slide-down',
      cardIn: 'card-in-tr',
      cardOut: 'card-out-right',
      image: 'images/moments/foto-14.jpg',
      words: [
        { text: 'I', time: 36.3 },
        { text: 'never', time: 36.6 },
        { text: 'know', time: 37.05 },
        { text: 'what', time: 37.45 },
        { text: 'to', time: 37.8 },
        { text: 'think', time: 38.1 },
        { text: 'about', time: 38.6 }
      ]
    },
    {
      startTime: 39.7,
      endTime: 44.7,
      animationType: 'cinematic-zoom',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-tl',
      videoSrc: 'videos/video-3.mp4',
      image: 'images/moments/foto-16.jpg',
      words: [
        { text: 'I', time: 39.95 },
        { text: 'think', time: 40.3 },
        { text: 'about', time: 40.8 },
        { text: 'you', time: 41.6 }
      ]
    },
    {
      startTime: 44.7,
      endTime: 49.9,
      animationType: 'slide-up',
      cardIn: 'card-in-br',
      cardOut: 'card-out-right',
      image: 'images/moments/foto-18.jpg',
      words: [
        { text: 'About', time: 45.2 },
        { text: 'you...', time: 46.0 }
      ]
    },
    {
      startTime: 49.9,
      endTime: 54.9,
      animationType: 'slide-right',
      cardIn: 'card-in-bl',
      cardOut: 'card-out-left',
      image: 'images/moments/foto-05.jpg',
      words: [
        { text: 'Do', time: 50.35 },
        { text: 'you', time: 50.65 },
        { text: 'think', time: 50.95 },
        { text: 'I', time: 51.55 },
        { text: 'have', time: 51.85 },
        { text: 'forgotten', time: 52.25 }
      ]
    },
    {
      startTime: 54.9,
      endTime: 59.0,
      animationType: 'cinematic-zoom',
      cardIn: 'card-in-br',
      cardOut: 'card-out-right',
      image: 'images/moments/foto-09.jpg',
      words: [
        { text: 'About', time: 55.15 },
        { text: 'you?', time: 55.9 }
      ]
    }
  ];

  const ALL_CARD_CLASSES = [
    'card-in-bl', 'card-in-br', 'card-in-tl', 'card-in-tr',
    'card-out-right', 'card-out-left', 'card-out-tr', 'card-out-tl'
  ];

  const EXIT_CLASS_MAP = {
    'slide-up': 'lyric-out-up',
    'slide-down': 'lyric-out-down',
    'slide-left': 'lyric-out-left',
    'slide-right': 'lyric-out-right',
    'cinematic-zoom': 'lyric-out-up'
  };

  let audioEl = null;
  let hasRealAudio = false;
  let hasStarted = false;
  let isPlaying = false;
  let simTime = 0;
  let simLastTick = 0;
  let rafId = null;
  let activeIndex = -1;
  let activeLayer = 0;
  let lyricSwapTimer = null;
  let exitCleanupTimer = null;
  let activeWordSpans = [];
  let customSlideMedia = loadCustomSlideMedia();
  let slideRenderToken = 0;

  /* ==========================================================================
     INDEPENDENT STORAGE FOR MUSIC SLIDE PHOTOS & VIDEOS
     Backward-compatible: value can be string (legacy DataURL) OR { type, key/src }
     ========================================================================== */
  function loadCustomSlideMedia() {
    try {
      const raw = window.localStorage.getItem(MUSIC_MEDIA_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCustomSlideMedia() {
    try {
      window.localStorage.setItem(MUSIC_MEDIA_KEY, JSON.stringify(customSlideMedia));
      return true;
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        App.ui.showToast('Penyimpanan penuh. Coba hapus media lama atau pilih berkas lebih kecil.', true);
        return false;
      }
      return true;
    }
  }

  function compressSlideImage(file, maxDimension = 1080, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca foto.'));
      reader.onload = (ev) => {
        const rawDataUrl = ev.target.result;
        const img = new Image();
        img.onerror = () => resolve(rawDataUrl);
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDimension || height > maxDimension) {
            const ratio = Math.min(maxDimension / width, maxDimension / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#121214';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          try {
            resolve(canvas.toDataURL('image/jpeg', quality));
          } catch {
            resolve(rawDataUrl);
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function resolveSlideMedia(slide, idx) {
    const custom = customSlideMedia[String(idx)];
    if (typeof custom === 'string' && custom) {
      return { type: 'image', url: custom };
    }
    if (custom && typeof custom === 'object') {
      if (custom.type === 'video' && custom.key && App.mediaDb) {
        const url = await App.mediaDb.getUrl(custom.key);
        if (url) return { type: 'video', url };
      } else if (custom.src) {
        return { type: 'image', url: custom.src };
      }
    }

    if (slide.videoSrc) return { type: 'video', url: slide.videoSrc };
    if (slide.image) return { type: 'image', url: slide.image };

    const gallery = (App.state && Array.isArray(App.state.gallery)) ? App.state.gallery : [];
    if (gallery.length > 0) {
      const gItem = gallery[idx % gallery.length];
      if (gItem.mediaType === 'video') {
        if (gItem.videoSrc) return { type: 'video', url: gItem.videoSrc };
        if (gItem.mediaKey && App.mediaDb) {
          const url = await App.mediaDb.getUrl(gItem.mediaKey);
          if (url) return { type: 'video', url };
        }
      }
      if (gItem.image) return { type: 'image', url: gItem.image };
    }
    return { type: 'image', url: DEFAULT_ALBUM_COVER_SRC };
  }

  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function getDuration() {
    if (hasRealAudio && audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      return audioEl.duration;
    }
    return DEFAULT_DURATION;
  }

  function getCurrentTime() {
    if (hasRealAudio && audioEl) return audioEl.currentTime || 0;
    return simTime;
  }

  function setCurrentTime(seconds) {
    const dur = getDuration();
    const clamped = Math.min(dur, Math.max(0, seconds));
    if (hasRealAudio && audioEl) {
      audioEl.currentTime = clamped;
    } else {
      simTime = clamped;
    }
    updateTimeUI();
    syncSlideByTime(clamped);
    updateWordHighlights(clamped);
  }

  function updateResetPhotoButton() {
    const btnReset = document.getElementById('btnResetMusicPhoto');
    if (!btnReset) return;
    const hasCustom = Boolean(customSlideMedia[String(activeIndex)]);
    btnReset.classList.toggle('is-visible', hasCustom);
  }

  function findSlideIndexForTime(sec) {
    let idx = 0;
    for (let i = 0; i < LYRIC_SLIDES.length; i++) {
      if (sec >= LYRIC_SLIDES[i].startTime) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }

  function updateWordHighlights(currentSec) {
    if (activeIndex < 0 || !activeWordSpans.length) return;
    const slide = LYRIC_SLIDES[activeIndex];
    if (!slide || !Array.isArray(slide.words)) return;

    const words = slide.words;
    let currentWordIdx = -1;

    for (let i = 0; i < words.length; i++) {
      if (currentSec >= words[i].time) {
        currentWordIdx = i;
      } else {
        break;
      }
    }

    for (let i = 0; i < activeWordSpans.length; i++) {
      const span = activeWordSpans[i];
      if (i < currentWordIdx) {
        span.classList.add('is-sung');
        span.classList.remove('is-current');
      } else if (i === currentWordIdx) {
        span.classList.remove('is-sung');
        span.classList.add('is-current');
      } else {
        span.classList.remove('is-sung', 'is-current');
      }
    }
  }

  function animateLyricTransition(slide, prevSlide) {
    const topSlot = document.getElementById('lyricSlotTop');
    if (!topSlot) return;

    clearTimeout(lyricSwapTimer);

    const prevAnim = prevSlide ? prevSlide.animationType : 'slide-up';
    const exitClass = EXIT_CLASS_MAP[prevAnim] || 'lyric-out-up';
    const existing = topSlot.querySelector('.lyric-text');
    const delay = existing ? 130 : 0;

    if (existing) {
      existing.className = `lyric-text ${exitClass}`;
    }

    lyricSwapTimer = setTimeout(() => {
      topSlot.innerHTML = '';
      activeWordSpans = [];

      const p = document.createElement('p');
      p.className = `lyric-text lyric-in-${slide.animationType || 'slide-up'}`;

      const words = Array.isArray(slide.words) ? slide.words : [];
      words.forEach((w) => {
        const span = document.createElement('span');
        span.className = 'lyric-word';
        span.textContent = w.text;
        span.setAttribute('data-word-time', String(w.time));
        p.appendChild(span);
        activeWordSpans.push(span);
      });

      topSlot.appendChild(p);
      updateWordHighlights(getCurrentTime());
    }, delay);
  }

  function applyBackdropMedia(media, nextLayer) {
    const bgImgs = [
      document.getElementById('musicBgA'),
      document.getElementById('musicBgB')
    ];
    const bgVideo = document.getElementById('musicBgVideo');

    if (media.type === 'video' && bgVideo) {
      bgImgs.forEach((el) => el && el.classList.remove('is-active'));
      if (bgVideo.src !== media.url) bgVideo.src = media.url;
      bgVideo.classList.add('is-active');
      bgVideo.play?.().catch(() => {});
    } else {
      if (bgVideo) {
        bgVideo.classList.remove('is-active');
        try { bgVideo.pause(); } catch {}
      }
      const other = nextLayer === 0 ? 1 : 0;
      if (bgImgs[nextLayer] && bgImgs[other]) {
        bgImgs[nextLayer].src = media.url;
        bgImgs[nextLayer].classList.add('is-active');
        bgImgs[other].classList.remove('is-active');
      }
    }
  }

  function transitionMediaCard(media, inClass, outClass, animateExit) {
    const cards = [
      document.getElementById('musicCardA'),
      document.getElementById('musicCardB')
    ];
    const imgs = [
      document.getElementById('musicPhotoA'),
      document.getElementById('musicPhotoB')
    ];
    const vids = [
      document.getElementById('musicVideoA'),
      document.getElementById('musicVideoB')
    ];
    if (!cards[0] || !cards[1] || !imgs[0] || !imgs[1]) return;

    clearTimeout(exitCleanupTimer);

    const next = activeLayer === 0 ? 1 : 0;
    const outgoingCard = cards[activeLayer];
    const outgoingVid = vids[activeLayer];
    const incomingCard = cards[next];
    const incomingImg = imgs[next];
    const incomingVid = vids[next];

    ALL_CARD_CLASSES.forEach((c) => outgoingCard.classList.remove(c));
    outgoingCard.classList.remove('is-active');
    if (animateExit) {
      outgoingCard.classList.add('is-exiting', outClass || 'card-out-right');
      exitCleanupTimer = setTimeout(() => {
        outgoingCard.classList.remove('is-exiting');
        ALL_CARD_CLASSES.forEach((c) => outgoingCard.classList.remove(c));
        if (outgoingVid) {
          try { outgoingVid.pause(); } catch {}
        }
      }, 820);
    } else {
      outgoingCard.classList.remove('is-exiting');
      if (outgoingVid) {
        try { outgoingVid.pause(); } catch {}
      }
    }

    if (media.type === 'video' && incomingVid) {
      incomingCard.classList.add('is-video');
      incomingVid.src = media.url;
      incomingVid.currentTime = 0;
      incomingVid.play?.().catch(() => {});
    } else {
      incomingCard.classList.remove('is-video');
      if (incomingVid) {
        try { incomingVid.pause(); } catch {}
      }
      incomingImg.src = media.url;
    }

    ALL_CARD_CLASSES.forEach((c) => incomingCard.classList.remove(c));
    incomingCard.classList.remove('is-exiting', 'is-active');
    void incomingCard.offsetWidth;
    incomingCard.classList.add('is-active', inClass || 'card-in-bl');

    applyBackdropMedia(media, next);
    activeLayer = next;
  }

  function swapActiveCardMediaOnly(media) {
    const cards = [
      document.getElementById('musicCardA'),
      document.getElementById('musicCardB')
    ];
    const imgs = [
      document.getElementById('musicPhotoA'),
      document.getElementById('musicPhotoB')
    ];
    const vids = [
      document.getElementById('musicVideoA'),
      document.getElementById('musicVideoB')
    ];
    const card = cards[activeLayer];
    const img = imgs[activeLayer];
    const vid = vids[activeLayer];
    if (!card) return;

    if (media.type === 'video' && vid) {
      card.classList.add('is-video');
      vid.src = media.url;
      vid.currentTime = 0;
      vid.play?.().catch(() => {});
    } else {
      card.classList.remove('is-video');
      if (vid) {
        try { vid.pause(); } catch {}
      }
      if (img) img.src = media.url;
    }
    applyBackdropMedia(media, activeLayer);
  }

  function updateDots(index) {
    const dots = document.querySelectorAll('#musicDots .music-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === index);
      d.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function showSlide(index, forceRefresh = false) {
    if (index < 0 || index >= LYRIC_SLIDES.length) return;
    if (index === activeIndex && !forceRefresh) return;

    const hadPrevious = activeIndex >= 0;
    const prevSlide = hadPrevious ? LYRIC_SLIDES[activeIndex] : null;
    const slide = LYRIC_SLIDES[index];
    activeIndex = index;

    animateLyricTransition(slide, prevSlide);
    updateResetPhotoButton();
    updateDots(index);

    const token = ++slideRenderToken;
    resolveSlideMedia(slide, index).then((media) => {
      if (token !== slideRenderToken) return;
      transitionMediaCard(
        media,
        slide.cardIn,
        prevSlide ? prevSlide.cardOut : 'card-out-right',
        hadPrevious
      );
    });
  }

  function syncSlideByTime(sec) {
    const idx = findSlideIndexForTime(sec);
    if (idx !== activeIndex) {
      showSlide(idx);
    }
  }

  function updateTimeUI() {
    const cur = getCurrentTime();
    const dur = getDuration();
    const rem = Math.max(0, dur - cur);
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    const curEl = document.getElementById('playerTimeCurrent');
    const remEl = document.getElementById('playerTimeRemain');
    const fillEl = document.getElementById('playerProgressFill');

    if (curEl) curEl.textContent = formatTime(cur);
    if (remEl) remEl.textContent = `-${formatTime(rem)}`;
    if (fillEl) fillEl.style.width = `${pct.toFixed(2)}%`;
  }

  function updatePlayButtonUI() {
    const card = document.getElementById('musicPlayerCard');
    const playIcon = document.getElementById('iconPlay');
    const pauseIcon = document.getElementById('iconPause');
    const btn = document.getElementById('btnPlayerPlay');

    if (card) card.classList.toggle('is-playing', isPlaying);
    if (playIcon) playIcon.style.display = isPlaying ? 'none' : 'block';
    if (pauseIcon) pauseIcon.style.display = isPlaying ? 'block' : 'none';
    if (btn) btn.setAttribute('aria-label', isPlaying ? 'Jeda lagu' : 'Putar lagu');
  }

  function updateVolumeUI() {
    const slider = document.getElementById('playerVolume');
    const iconOn = document.getElementById('iconVolOn');
    const iconOff = document.getElementById('iconVolOff');
    const isMuted = audioEl ? (audioEl.muted || audioEl.volume === 0) : (slider && Number(slider.value) === 0);

    if (iconOn) iconOn.style.display = isMuted ? 'none' : 'block';
    if (iconOff) iconOff.style.display = isMuted ? 'block' : 'none';
  }

  function playbackLoop(now) {
    if (!isPlaying) return;

    let currentSec = 0;
    if (hasRealAudio && audioEl) {
      currentSec = audioEl.currentTime || 0;
      updateTimeUI();
      syncSlideByTime(currentSec);
      updateWordHighlights(currentSec);
    } else {
      const dt = simLastTick ? Math.min(0.25, (now - simLastTick) / 1000) : 0;
      simLastTick = now;
      simTime += dt;
      if (simTime >= DEFAULT_DURATION) simTime = 0;
      currentSec = simTime;
      updateTimeUI();
      syncSlideByTime(currentSec);
      updateWordHighlights(currentSec);
    }

    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(playbackLoop);
    }
  }

  function activateStage() {
    if (hasStarted) return;
    hasStarted = true;
    const section = document.getElementById('lagu-kita');
    if (section) section.classList.add('is-started');
    showSlide(activeIndex >= 0 ? activeIndex : 0, true);
  }

  function startPlayback() {
    activateStage();
    isPlaying = true;
    simLastTick = typeof performance !== 'undefined' ? performance.now() : Date.now();
    updatePlayButtonUI();

    if (hasRealAudio && audioEl) {
      audioEl.play().catch(() => {
        isPlaying = false;
        updatePlayButtonUI();
      });
    }

    if (typeof window.cancelAnimationFrame === 'function' && rafId) {
      window.cancelAnimationFrame(rafId);
    }
    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(playbackLoop);
    }
  }

  function pausePlayback() {
    isPlaying = false;
    updatePlayButtonUI();

    if (hasRealAudio && audioEl) {
      audioEl.pause();
    }
    if (typeof window.cancelAnimationFrame === 'function' && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function togglePlayback() {
    if (isPlaying) pausePlayback();
    else startPlayback();
  }

  function jumpSlide(delta) {
    activateStage();
    const base = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx = (base + delta + LYRIC_SLIDES.length) % LYRIC_SLIDES.length;
    const targetTime = LYRIC_SLIDES[nextIdx].startTime;
    if (hasRealAudio && audioEl) {
      audioEl.currentTime = Math.min(getDuration(), targetTime);
    } else {
      simTime = targetTime;
    }
    updateTimeUI();
    showSlide(nextIdx, true);
    updateWordHighlights(targetTime);
  }

  function renderDots() {
    const dotsWrap = document.getElementById('musicDots');
    if (!dotsWrap) return;
    dotsWrap.innerHTML = LYRIC_SLIDES.map((_, i) => `
      <button type="button" class="music-dot${i === 0 ? ' is-active' : ''}" data-music-dot="${i}" aria-label="Lirik ke-${i + 1}"></button>
    `).join('');
  }

  function refreshPhotos() {
    if (activeIndex >= 0) {
      resolveSlideMedia(LYRIC_SLIDES[activeIndex], activeIndex).then((media) => {
        swapActiveCardMediaOnly(media);
        updateResetPhotoButton();
      });
    } else {
      resolveSlideMedia(LYRIC_SLIDES[0], 0).then((media) => {
        applyBackdropMedia(media, 0);
      });
    }
  }

  function init() {
    const section = document.getElementById('lagu-kita');
    if (!section) return;

    audioEl = document.getElementById('musicAudioEl');
    const coverImg = document.getElementById('playerCoverImg');
    if (coverImg && !coverImg.getAttribute('src')) {
      coverImg.src = DEFAULT_ALBUM_COVER_SRC;
    }

    const volSlider = document.getElementById('playerVolume');
    const btnMute = document.getElementById('btnPlayerMute');

    if (audioEl) {
      audioEl.volume = volSlider ? Number(volSlider.value) : 0.8;
      if (!audioEl.getAttribute('src')) {
        audioEl.src = DEFAULT_AUDIO_SRC;
      }
      hasRealAudio = true;

      audioEl.addEventListener('error', () => {
        hasRealAudio = false;
      });
    }

    renderDots();
    refreshPhotos();
    updateTimeUI();
    updatePlayButtonUI();
    updateVolumeUI();

    document.getElementById('btnPlayerPlay')?.addEventListener('click', togglePlayback);
    document.getElementById('btnPlayerPrev')?.addEventListener('click', () => jumpSlide(-1));
    document.getElementById('btnPlayerNext')?.addEventListener('click', () => jumpSlide(1));

    const topSlot = document.getElementById('lyricSlotTop');
    if (topSlot) {
      topSlot.addEventListener('click', (e) => {
        const wordEl = e.target.closest('[data-word-time]');
        if (!wordEl) return;
        const t = Number(wordEl.getAttribute('data-word-time'));
        if (!Number.isNaN(t)) setCurrentTime(t);
      });
    }

    const progressBar = document.getElementById('playerProgressBar');
    if (progressBar) {
      progressBar.addEventListener('click', (e) => {
        activateStage();
        const rect = progressBar.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        setCurrentTime(ratio * getDuration());
      });
    }

    if (volSlider) {
      volSlider.addEventListener('input', () => {
        const val = Number(volSlider.value);
        if (audioEl) {
          audioEl.volume = val;
          audioEl.muted = val === 0;
        }
        updateVolumeUI();
      });
    }

    if (btnMute) {
      btnMute.addEventListener('click', () => {
        if (audioEl) {
          audioEl.muted = !audioEl.muted;
          if (!audioEl.muted && audioEl.volume === 0) {
            audioEl.volume = 0.7;
            if (volSlider) volSlider.value = '0.7';
          }
        } else if (volSlider) {
          volSlider.value = Number(volSlider.value) > 0 ? '0' : '0.8';
        }
        updateVolumeUI();
      });
    }

    // Independent Photo OR Video Picker for Current Music Slide ONLY
    const slideMediaInput = document.getElementById('inputMusicSlidePhoto');
    const btnChangePhoto = document.getElementById('btnChangeMusicPhoto');
    const btnResetPhoto = document.getElementById('btnResetMusicPhoto');

    if (btnChangePhoto && slideMediaInput) {
      btnChangePhoto.addEventListener('click', () => slideMediaInput.click());

      slideMediaInput.addEventListener('change', async () => {
        const file = slideMediaInput.files && slideMediaInput.files[0];
        slideMediaInput.value = '';
        if (!file || activeIndex < 0) return;

        const isImg = (file.type && file.type.startsWith('image/')) || /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(file.name || '');
        const isVid = (file.type && file.type.startsWith('video/')) || /\.(mp4|webm|mov|m4v|ogg|ogv)$/i.test(file.name || '');
        if (!isImg && !isVid) {
          App.ui.showToast('Mohon pilih berkas foto atau video (JPG, PNG, MP4, WebM).', true);
          return;
        }

        const idxKey = String(activeIndex);
        const prev = { ...customSlideMedia };
        const oldEntry = customSlideMedia[idxKey];

        try {
          if (isVid) {
            const dbKey = `music-slide-vid-${idxKey}`;
            const url = await App.mediaDb.put(dbKey, file);
            customSlideMedia[idxKey] = { type: 'video', key: dbKey };
            if (saveCustomSlideMedia()) {
              swapActiveCardMediaOnly({ type: 'video', url });
              updateResetPhotoButton();
              App.ui.showToast(`Video khusus lirik ke-${activeIndex + 1} berhasil dipasang (Galeri di atas tetap aman).`);
            } else {
              customSlideMedia = prev;
            }
          } else {
            if (oldEntry && typeof oldEntry === 'object' && oldEntry.key && App.mediaDb) {
              await App.mediaDb.remove(oldEntry.key);
            }
            const dataUrl = await compressSlideImage(file);
            customSlideMedia[idxKey] = { type: 'image', src: dataUrl };
            if (saveCustomSlideMedia()) {
              swapActiveCardMediaOnly({ type: 'image', url: dataUrl });
              updateResetPhotoButton();
              App.ui.showToast(`Foto khusus lirik ke-${activeIndex + 1} berhasil diganti (Galeri di atas tetap aman).`);
            } else {
              customSlideMedia = prev;
            }
          }
        } catch {
          customSlideMedia = prev;
          App.ui.showToast('Gagal memuat media dari perangkat.', true);
        }
      });
    }

    if (btnResetPhoto) {
      btnResetPhoto.addEventListener('click', async () => {
        const idxKey = String(activeIndex);
        const entry = customSlideMedia[idxKey];
        if (activeIndex < 0 || !entry) return;
        if (entry && typeof entry === 'object' && entry.key && App.mediaDb) {
          await App.mediaDb.remove(entry.key);
        }
        delete customSlideMedia[idxKey];
        saveCustomSlideMedia();
        const media = await resolveSlideMedia(LYRIC_SLIDES[activeIndex], activeIndex);
        swapActiveCardMediaOnly(media);
        updateResetPhotoButton();
        App.ui.showToast('Media slide dikembalikan ke bawaan.');
      });
    }

    if (audioEl) {
      audioEl.addEventListener('timeupdate', () => {
        if (!hasRealAudio) return;
        updateTimeUI();
        syncSlideByTime(audioEl.currentTime);
        updateWordHighlights(audioEl.currentTime);
      });
      audioEl.addEventListener('loadedmetadata', updateTimeUI);
      audioEl.addEventListener('ended', () => {
        audioEl.currentTime = 0;
        activeIndex = -1;
        startPlayback();
      });
    }

    const dotsWrap = document.getElementById('musicDots');
    if (dotsWrap) {
      dotsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-music-dot]');
        if (!btn) return;
        const idx = Number(btn.getAttribute('data-music-dot'));
        if (Number.isNaN(idx) || !LYRIC_SLIDES[idx]) return;
        activateStage();
        setCurrentTime(LYRIC_SLIDES[idx].startTime);
        showSlide(idx, true);
      });
    }
  }

  App.music = {
    LYRIC_SLIDES,
    refreshPhotos,
    showSlide,
    updateWordHighlights,
    init
  };
})(window.LidyaAbel = window.LidyaAbel || {});
