(function (App) {
  'use strict';

  const ID_MONTHS = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  function formatDateID(isoDateStr) {
    if (!isoDateStr) return '';
    const datePart = isoDateStr.split('T')[0];
    const [y, m, d] = datePart.split('-').map(Number);
    if ([y, m, d].some(isNaN)) return isoDateStr;
    return `${d} ${ID_MONTHS[m - 1] || ''} ${y}`;
  }

  function uid(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  let lastFocusedEl = null;
  let pendingConfirm = null;

  function showToast(msg, isError = false) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.toggle('is-error', Boolean(isError));
    toastEl.classList.add('is-visible');
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3000);
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    modalEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const focusable = modalEl.querySelector('input:not([type="hidden"]), textarea, button');
    if (focusable) setTimeout(() => focusable.focus(), 50);
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    // Pause any playing video inside the modal (e.g. Lightbox or upload preview)
    modalEl.querySelectorAll('video').forEach((v) => {
      try { v.pause(); } catch {}
    });
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.style.overflow = '';
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function askConfirm({ title, message, confirmLabel = 'Ya, Hapus', onConfirm }) {
    const modalConfirm = document.getElementById('modalConfirm');
    document.getElementById('modalConfirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    document.getElementById('btnConfirmAction').textContent = confirmLabel;
    pendingConfirm = onConfirm;
    openModal(modalConfirm);
  }

  function applyHeartsState() {
    const heartsCanvas = document.getElementById('heartsCanvas');
    const btnToggleHearts = document.getElementById('btnToggleHearts');
    const heartsToggleLabel = document.getElementById('heartsToggleLabel');
    if (!heartsCanvas || !btnToggleHearts || !heartsToggleLabel) return;

    const on = Boolean(App.state.heartsEnabled);
    heartsCanvas.classList.toggle('is-off', !on);
    btnToggleHearts.classList.toggle('is-off', !on);
    btnToggleHearts.setAttribute('aria-pressed', String(on));
    heartsToggleLabel.textContent = on ? 'Hati: Nyala' : 'Hati: Mati';
  }

  function initFloatingHearts() {
    const heartsCanvas = document.getElementById('heartsCanvas');
    const btnToggleHearts = document.getElementById('btnToggleHearts');
    if (!heartsCanvas || !btnToggleHearts) return;

    const presets = [
      { left: '6%', size: 12, dur: 19, delay: -2, alpha: 0.24, sway: 16 },
      { left: '14%', size: 10, dur: 22, delay: -11, alpha: 0.2, sway: -14 },
      { left: '22%', size: 16, dur: 17, delay: -6, alpha: 0.28, sway: 20 },
      { left: '34%', size: 11, dur: 24, delay: -15, alpha: 0.18, sway: -16 },
      { left: '48%', size: 14, dur: 20, delay: -9, alpha: 0.22, sway: 12 },
      { left: '63%', size: 10, dur: 23, delay: -4, alpha: 0.2, sway: -18 },
      { left: '72%', size: 15, dur: 18, delay: -13, alpha: 0.26, sway: 18 },
      { left: '81%', size: 13, dur: 21, delay: -7, alpha: 0.24, sway: -14 },
      { left: '89%', size: 16, dur: 19, delay: -16, alpha: 0.25, sway: 14 },
      { left: '94%', size: 11, dur: 25, delay: -3, alpha: 0.2, sway: -12 }
    ];

    heartsCanvas.innerHTML = presets.map((h) => `
      <span class="floating-heart" style="left:${h.left}; --size:${h.size}px; --dur:${h.dur}s; --delay:${h.delay}s; --alpha:${h.alpha}; --sway:${h.sway}px;">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </span>
    `).join('');

    btnToggleHearts.addEventListener('click', () => {
      App.state.heartsEnabled = !App.state.heartsEnabled;
      applyHeartsState();
      App.storage.saveState();
    });

    applyHeartsState();
  }

  function initModals() {
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
      backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => closeModal(backdrop));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openDialogs = document.querySelectorAll('.modal-backdrop.is-open');
        if (openDialogs.length > 0) closeModal(openDialogs[openDialogs.length - 1]);
      }
    });

    const btnConfirmAction = document.getElementById('btnConfirmAction');
    const modalConfirm = document.getElementById('modalConfirm');
    if (btnConfirmAction) {
      btnConfirmAction.addEventListener('click', () => {
        const cb = pendingConfirm;
        pendingConfirm = null;
        closeModal(modalConfirm);
        if (typeof cb === 'function') cb();
      });
    }
  }

  function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initObservers() {
    const navLinks = document.getElementById('navLinks');
    const reveals = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-reveal-ready');
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              // Reset gently only once completely outside viewport so revisiting a section glides smoothly again
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => revealObs.observe(el));

      if (navLinks) {
        const navItems = Array.from(navLinks.querySelectorAll('a'));
        const sections = navItems
          .map((a) => document.querySelector(a.getAttribute('href')))
          .filter(Boolean);

        const navObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = '#' + entry.target.id;
                navItems.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
              }
            });
          },
          { rootMargin: '-35% 0px -55% 0px' }
        );
        sections.forEach((sec) => navObs.observe(sec));
      }
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    let ticking = false;
    function updateBar() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, (window.scrollY || doc.scrollTop || 0) / maxScroll));
      bar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    // Re-trigger calm section entrance when navigating via top links or Hero CTA
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetSec = document.querySelector(targetId);
        if (!targetSec) return;
        const revealEls = targetSec.querySelectorAll('.reveal');
        revealEls.forEach((el) => {
          el.classList.remove('is-visible');
          void el.offsetWidth;
          setTimeout(() => el.classList.add('is-visible'), 180);
        });
      });
    });

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        if (typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(updateBar);
        } else {
          updateBar();
        }
      }
    }, { passive: true });
    updateBar();
  }

  App.ui = {
    formatDateID,
    uid,
    escapeHTML,
    showToast,
    openModal,
    closeModal,
    askConfirm,
    applyHeartsState,
    init() {
      initModals();
      initNavigation();
      initFloatingHearts();
      initObservers();
      initScrollProgress();
    }
  };
})(window.LidyaAbel = window.LidyaAbel || {});
