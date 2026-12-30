(function (App) {
  'use strict';

  let isEnvelopeOpen = false;

  function render() {
    const { salutation, body, signature } = App.state.loveLetter;
    document.getElementById('previewLetterTitle').textContent = salutation;
    document.getElementById('previewLetterExcerpt').textContent = body;
    document.getElementById('letterTitleDisplay').textContent = salutation;
    document.getElementById('letterBodyDisplay').textContent = body;
    document.getElementById('letterSignatureDisplay').textContent = signature;
  }

  function setEnvelopeState(open) {
    isEnvelopeOpen = Boolean(open);
    const scene = document.getElementById('envelopeScene');
    const trigger = document.getElementById('envelopeTrigger');
    const sheetWrap = document.getElementById('letterSheetWrap');
    const subtitle = document.getElementById('envelopeSubtitle');

    scene.classList.toggle('is-open', isEnvelopeOpen);
    sheetWrap.classList.toggle('is-open', isEnvelopeOpen);
    trigger.setAttribute('aria-expanded', String(isEnvelopeOpen));
    sheetWrap.setAttribute('aria-hidden', String(!isEnvelopeOpen));
    subtitle.textContent = isEnvelopeOpen
      ? 'Surat terbuka — klik amplop lagi jika ingin melipatnya kembali.'
      : 'Klik amplop di bawah ini untuk membukanya.';
  }

  function init() {
    const trigger = document.getElementById('envelopeTrigger');
    const modal = document.getElementById('modalLetter');
    const form = document.getElementById('formLetter');

    trigger.addEventListener('click', () => setEnvelopeState(!isEnvelopeOpen));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setEnvelopeState(!isEnvelopeOpen);
      }
    });

    document.getElementById('btnCloseEnvelope').addEventListener('click', () => {
      setEnvelopeState(false);
      trigger.focus();
    });

    document.getElementById('btnEditLetter').addEventListener('click', () => {
      document.getElementById('inputLetterSalutation').value = App.state.loveLetter.salutation;
      document.getElementById('inputLetterBody').value = App.state.loveLetter.body;
      document.getElementById('inputLetterSignature').value = App.state.loveLetter.signature;
      App.ui.openModal(modal);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const salutation = document.getElementById('inputLetterSalutation').value.trim();
      const body = document.getElementById('inputLetterBody').value.trim();
      const signature = document.getElementById('inputLetterSignature').value.trim();
      if (!salutation || !body || !signature) return;

      App.state.loveLetter = { salutation, body, signature };
      if (App.storage.saveState()) {
        render();
        App.ui.closeModal(modal);
        App.ui.showToast('Surat cinta berhasil disimpan.');
      }
    });

    render();
  }

  App.letter = { render, setEnvelopeState, init };
})(window.LidyaAbel = window.LidyaAbel || {});
