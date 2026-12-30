(function (App) {
  'use strict';

  function boot() {
    App.ui.init();
    if (App.lockscreen) App.lockscreen.init();
    App.counter.init();
    App.timeline.init();
    App.gallery.init();
    App.flipcards.init();
    App.letter.init();
    if (App.music) App.music.init();

    const btnReset = document.getElementById('btnResetDefaults');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        App.ui.askConfirm({
          title: 'Kembalikan ke Contoh Awal?',
          message: 'Semua perubahan (tanggal jadian, cerita, foto Polaroid, kartu flip, dan surat) akan dikembalikan ke isi contoh awal.',
          confirmLabel: 'Ya, Kembalikan',
          onConfirm: () => {
            App.state = App.storage.getDefaultData();
            if (App.storage.saveState()) {
              App.ui.applyHeartsState();
              App.counter.update();
              App.timeline.render();
              App.gallery.render();
              App.flipcards.render();
              App.letter.render();
              App.letter.setEnvelopeState(false);
              if (App.music) App.music.refreshPhotos();
              App.ui.showToast('Semua konten dikembalikan ke contoh awal.');
            }
          }
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.LidyaAbel = window.LidyaAbel || {});
