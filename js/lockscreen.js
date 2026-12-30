(function (App) {
  'use strict';

  /* ==========================================================================
     PENGATURAN PASSCODE (6 DIGIT)
     - PIN default saat ini: '140126' (14 Januari 2026)
     - Kosongkan CUSTOM_PIN ('') jika ingin otomatis mengikuti Tanggal Jadian
       di localStorage dengan format DDMMYY.
     ========================================================================== */
  const CUSTOM_PIN = '140126';
  const SESSION_KEY = 'abel_lidya_lock_unlocked_v2';

  let enteredDigits = [];
  let isChecking = false;
  let isUnlocked = false;
  let resetTimer = null;

  function getExpectedPin() {
    if (/^\d{4,8}$/.test(CUSTOM_PIN)) return CUSTOM_PIN;

    const raw = (App.state && App.state.anniversaryDate) || '2026-01-14';
    const datePart = String(raw).split('T')[0];
    const parts = datePart.split('-');
    if (parts.length === 3) {
      const dd = parts[2].padStart(2, '0').slice(-2);
      const mm = parts[1].padStart(2, '0').slice(-2);
      const yy = parts[0].slice(-2);
      if (/^\d{6}$/.test(dd + mm + yy)) return dd + mm + yy;
    }
    return '140126';
  }

  function isSessionUnlocked() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }

  function markSessionUnlocked() {
    try {
      // Hapus atau beri komentar pada baris di bawah ini jika ingin lock screen
      // selalu muncul setiap kali halaman di-refresh.
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted sessionStorage errors
    }
  }

  function clearSessionUnlocked() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore restricted sessionStorage errors
    }
  }

  function renderHearts() {
    const hearts = document.querySelectorAll('#lockHearts .lock-heart');
    hearts.forEach((el, idx) => {
      el.classList.toggle('is-filled', idx < enteredDigits.length);
    });
  }

  function showFeedback(text, isOk = false) {
    const feedback = document.getElementById('lockFeedback');
    if (!feedback) return;
    feedback.textContent = text;
    feedback.classList.toggle('is-ok', Boolean(isOk));
    feedback.classList.toggle('is-visible', Boolean(text));
  }

  function pulseKeyButton(selector) {
    const btn = document.querySelector(selector);
    if (!btn) return;
    btn.classList.add('is-pressed');
    setTimeout(() => btn.classList.remove('is-pressed'), 130);
  }

  function unlockScreen() {
    const overlay = document.getElementById('lockOverlay');
    const card = document.getElementById('lockCard');
    isUnlocked = true;
    markSessionUnlocked();

    showFeedback('');
    if (card) card.classList.add('is-success');

    setTimeout(() => {
      if (overlay) overlay.classList.add('is-unlocked');
      document.body.classList.remove('is-locked');
      setTimeout(() => {
        if (overlay && isUnlocked) overlay.classList.add('is-hidden');
      }, 560);
    }, 360);
  }

  function lockScreen() {
    const overlay = document.getElementById('lockOverlay');
    const card = document.getElementById('lockCard');
    if (!overlay) return;

    clearTimeout(resetTimer);
    clearSessionUnlocked();
    isUnlocked = false;
    isChecking = false;
    enteredDigits = [];
    renderHearts();
    showFeedback('');

    if (card) {
      card.classList.remove('is-success', 'is-shaking');
    }

    overlay.classList.remove('is-hidden');
    void overlay.offsetWidth; // trigger smooth fade-in transition
    overlay.classList.remove('is-unlocked');
    document.body.classList.add('is-locked');
  }

  function handleWrongPin() {
    const card = document.getElementById('lockCard');
    isChecking = true;
    showFeedback('PIN salah, coba lagi.', false);

    if (card) {
      card.classList.remove('is-shaking');
      void card.offsetWidth;
      card.classList.add('is-shaking');
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      enteredDigits = [];
      renderHearts();
      if (card) card.classList.remove('is-shaking');
      isChecking = false;
    }, 620);
  }

  function pushDigit(digit) {
    const expected = getExpectedPin();
    if (isUnlocked || isChecking || enteredDigits.length >= expected.length) return;
    showFeedback('');
    enteredDigits.push(String(digit));
    renderHearts();

    if (enteredDigits.length === expected.length) {
      const attempt = enteredDigits.join('');
      if (attempt === expected) {
        isChecking = true;
        unlockScreen();
      } else {
        handleWrongPin();
      }
    }
  }

  function popDigit() {
    if (isUnlocked || isChecking || !enteredDigits.length) return;
    enteredDigits.pop();
    renderHearts();
  }

  function clearDigits() {
    if (isUnlocked || isChecking) return;
    enteredDigits = [];
    renderHearts();
    showFeedback('');
  }

  function init() {
    const overlay = document.getElementById('lockOverlay');
    const keypad = document.getElementById('lockKeypad');
    const reopenBtn = document.getElementById('btnReopenLock');
    if (!overlay || !keypad) return;

    if (reopenBtn) {
      reopenBtn.addEventListener('click', lockScreen);
    }

    if (isSessionUnlocked()) {
      isUnlocked = true;
      overlay.classList.add('is-hidden');
      document.body.classList.remove('is-locked');
    } else {
      document.body.classList.add('is-locked');
      renderHearts();
    }

    keypad.addEventListener('click', (e) => {
      const numBtn = e.target.closest('[data-lock-digit]');
      if (numBtn) {
        pushDigit(numBtn.getAttribute('data-lock-digit'));
        return;
      }

      if (e.target.closest('[data-lock-backspace]')) {
        popDigit();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (isUnlocked) return;

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        pulseKeyButton(`[data-lock-digit="${e.key}"]`);
        pushDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        pulseKeyButton('[data-lock-backspace]');
        popDigit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        clearDigits();
      }
    });
  }

  App.lockscreen = {
    getExpectedPin,
    lockScreen,
    init
  };
})(window.LidyaAbel = window.LidyaAbel || {});
