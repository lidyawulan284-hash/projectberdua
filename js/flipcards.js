(function (App) {
  'use strict';

  function openAddModal() {
    document.getElementById('modalCardTitle').textContent = 'Tambah Kartu Baru';
    document.getElementById('cardEditId').value = '';
    document.getElementById('inputCardFront').value = '';
    document.getElementById('inputCardBack').value = '';
    App.ui.openModal(document.getElementById('modalCard'));
  }

  function toggleFlip(cardEl) {
    const flipped = cardEl.classList.toggle('is-flipped');
    cardEl.setAttribute('aria-pressed', String(flipped));
  }

  function render() {
    const container = document.getElementById('flipContainer');
    const { escapeHTML } = App.ui;

    if (!App.state.flipCards.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Belum ada kartu alasan manis. Tambahkan kartu pertama untuk Abel.</p>
          <button type="button" class="btn btn-soft-rose" id="btnEmptyCard">+ Tambah Kartu Pertama</button>
        </div>
      `;
      document.getElementById('btnEmptyCard')?.addEventListener('click', openAddModal);
      return;
    }

    const html = App.state.flipCards.map((card, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      return `
        <div
          class="flip-card stagger-item"
          style="--stagger:${idx % 6};"
          data-card-id="${escapeHTML(card.id)}"
          role="button"
          tabindex="0"
          aria-pressed="false"
          aria-label="Kartu ${num}: ${escapeHTML(card.front)}. Klik untuk membaca."
        >
          <div class="flip-card-inner">
            <div class="flip-face flip-front">
              <span class="flip-num">${num}</span>
              <h3 class="flip-front-title">${escapeHTML(card.front)}</h3>
              <span class="flip-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path>
                  <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"></path>
                </svg>
                <span>Klik untuk membaca</span>
              </span>
            </div>

            <div class="flip-face flip-back">
              <div class="flip-back-top">
                <span>${num}</span>
                <span>&hearts;</span>
              </div>
              <p class="flip-back-message">${escapeHTML(card.back)}</p>
              <div class="flip-back-bottom">
                <span class="flip-back-note">untuk Abel</span>
                <div class="flip-back-actions">
                  <button type="button" class="icon-action" data-edit-card="${escapeHTML(card.id)}" aria-label="Edit kartu ${escapeHTML(card.front)}" title="Edit kartu">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                    </svg>
                  </button>
                  <button type="button" class="icon-action" data-delete-card="${escapeHTML(card.id)}" aria-label="Hapus kartu ${escapeHTML(card.front)}" title="Hapus kartu">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `<div class="flip-grid">${html}</div>`;
  }

  function init() {
    const container = document.getElementById('flipContainer');
    const modal = document.getElementById('modalCard');
    const form = document.getElementById('formCard');

    document.getElementById('btnAddCard').addEventListener('click', openAddModal);

    container.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-card]');
      if (editBtn) {
        e.stopPropagation();
        const id = editBtn.getAttribute('data-edit-card');
        const card = App.state.flipCards.find((c) => c.id === id);
        if (!card) return;
        document.getElementById('modalCardTitle').textContent = 'Edit Kartu';
        document.getElementById('cardEditId').value = card.id;
        document.getElementById('inputCardFront').value = card.front;
        document.getElementById('inputCardBack').value = card.back;
        App.ui.openModal(modal);
        return;
      }

      const delBtn = e.target.closest('[data-delete-card]');
      if (delBtn) {
        e.stopPropagation();
        const id = delBtn.getAttribute('data-delete-card');
        const card = App.state.flipCards.find((c) => c.id === id);
        if (!card) return;
        App.ui.askConfirm({
          title: 'Hapus Kartu Ini?',
          message: `Kartu "${card.front}" akan dihapus dari Alasan Manis.`,
          onConfirm: () => {
            App.state.flipCards = App.state.flipCards.filter((c) => c.id !== id);
            if (App.storage.saveState()) {
              render();
              App.ui.showToast('Kartu berhasil dihapus.');
            }
          }
        });
        return;
      }

      const cardEl = e.target.closest('.flip-card');
      if (cardEl) toggleFlip(cardEl);
    });

    container.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('button')) return;
      const cardEl = e.target.closest('.flip-card');
      if (cardEl) {
        e.preventDefault();
        toggleFlip(cardEl);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const front = document.getElementById('inputCardFront').value.trim();
      const back = document.getElementById('inputCardBack').value.trim();
      if (!front || !back) return;

      const editId = document.getElementById('cardEditId').value;
      if (editId) {
        const target = App.state.flipCards.find((c) => c.id === editId);
        if (target) {
          target.front = front;
          target.back = back;
        }
      } else {
        App.state.flipCards.push({ id: App.ui.uid('fc'), front, back });
      }

      if (App.storage.saveState()) {
        render();
        App.ui.closeModal(modal);
        App.ui.showToast(editId ? 'Kartu berhasil diperbarui.' : 'Kartu baru berhasil ditambahkan.');
      }
    });

    render();
  }

  App.flipcards = { render, init };
})(window.LidyaAbel = window.LidyaAbel || {});
