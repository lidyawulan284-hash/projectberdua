(function (App) {
  'use strict';

  function parseAnniversaryDate(str) {
    if (!str) return new Date(2024, 1, 14, 19, 0, 0);
    const [datePart, timePart = '00:00'] = str.split('T');
    const [y, m, d] = datePart.split('-').map(Number);
    const [hh = 0, mm = 0] = timePart.split(':').map(Number);
    if ([y, m, d].some(isNaN)) return new Date(2024, 1, 14, 19, 0, 0);
    return new Date(y, m - 1, d, hh, mm, 0);
  }

  function addMonthsClamped(baseDate, totalMonths) {
    const targetYear = baseDate.getFullYear() + Math.floor((baseDate.getMonth() + totalMonths) / 12);
    const targetMonth = (((baseDate.getMonth() + totalMonths) % 12) + 12) % 12;
    const maxDay = new Date(targetYear, targetMonth + 1, 0).getDate();
    const clampedDay = Math.min(baseDate.getDate(), maxDay);
    return new Date(
      targetYear,
      targetMonth,
      clampedDay,
      baseDate.getHours(),
      baseDate.getMinutes(),
      baseDate.getSeconds(),
      baseDate.getMilliseconds()
    );
  }

  function computeTimeMetrics(startDate, endDate) {
    let from = new Date(startDate.getTime());
    let to = new Date(endDate.getTime());
    let isFuture = false;

    if (from > to) {
      isFuture = true;
      const tmp = from;
      from = to;
      to = tmp;
    }

    const totalSec = Math.max(0, Math.floor((to.getTime() - from.getTime()) / 1000));
    const totalDays = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    let totalMonths = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    let anchor = addMonthsClamped(from, totalMonths);
    if (anchor > to) {
      totalMonths -= 1;
      anchor = addMonthsClamped(from, totalMonths);
    }

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const calDays = Math.max(0, Math.floor((to.getTime() - anchor.getTime()) / 86400000));

    return { totalDays, hours, minutes, seconds, years, months, calDays, isFuture };
  }

  let lastSecondText = '';

  function update() {
    const start = parseAnniversaryDate(App.state.anniversaryDate);
    const m = computeTimeMetrics(start, new Date());

    document.getElementById('cntTotalDays').textContent = m.totalDays;
    document.getElementById('cntHours').textContent = String(m.hours).padStart(2, '0');
    document.getElementById('cntMinutes').textContent = String(m.minutes).padStart(2, '0');

    const secEl = document.getElementById('cntSeconds');
    const secStr = String(m.seconds).padStart(2, '0');
    if (secEl.textContent !== secStr) {
      secEl.textContent = secStr;
      if (lastSecondText) {
        secEl.classList.remove('is-ticking');
        void secEl.offsetWidth;
        secEl.classList.add('is-ticking');
      }
      lastSecondText = secStr;
    }

    document.getElementById('anniversaryDisplay').textContent = App.ui.formatDateID(App.state.anniversaryDate);

    const eyebrow = document.getElementById('counterEyebrow');
    const prefix = document.getElementById('counterSincePrefix');
    if (m.isFuture) {
      eyebrow.textContent = 'Menuju Hari Spesial';
      prefix.textContent = 'Menghitung mundur menuju';
    } else {
      eyebrow.textContent = 'Sejak Hari Itu';
      prefix.textContent = 'Kita telah melangkah bersama sejak';
    }

    document.getElementById('counterBreakdown').innerHTML =
      `Atau tepat <strong>${m.years} Tahun</strong> &middot; <strong>${m.months} Bulan</strong> &middot; <strong>${m.calDays} Hari</strong>`;
  }

  function init() {
    const modalAnniversary = document.getElementById('modalAnniversary');
    const formAnniversary = document.getElementById('formAnniversary');
    const inputDate = document.getElementById('inputAnniversaryDate');
    const inputTime = document.getElementById('inputAnniversaryTime');

    document.getElementById('btnEditAnniversary').addEventListener('click', () => {
      const [datePart = '2024-02-14', timePart = '19:00'] = (App.state.anniversaryDate || '').split('T');
      inputDate.value = datePart;
      inputTime.value = timePart.slice(0, 5) || '00:00';
      App.ui.openModal(modalAnniversary);
    });

    formAnniversary.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateVal = inputDate.value;
      const timeVal = inputTime.value || '00:00';
      if (!dateVal) return;

      App.state.anniversaryDate = `${dateVal}T${timeVal}`;
      if (App.storage.saveState()) {
        update();
        App.ui.closeModal(modalAnniversary);
        App.ui.showToast('Tanggal jadian berhasil diperbarui.');
      }
    });

    update();
    setInterval(update, 1000);
  }

  App.counter = {
    computeTimeMetrics,
    update,
    init
  };
})(window.LidyaAbel = window.LidyaAbel || {});
