(function (App) {
  'use strict';

  function openAddModal() {
    document.getElementById('modalTimelineTitle').textContent = 'Tambah Momen Baru';
    document.getElementById('timelineEditId').value = '';
    document.getElementById('inputTimelineTag').value = '';
    document.getElementById('inputTimelineTitle').value = '';
    document.getElementById('inputTimelineStory').value = '';
    App.ui.openModal(document.getElementById('modalTimeline'));
  }

  function render() {
    const container = document.getElementById('timelineContainer');
    const { escapeHTML } = App.ui;

    if (!App.state.timeline.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Belum ada momen di Cerita Kita. Tambahkan momen spesial pertama kalian.</p>
          <button type="button" class="btn btn-soft-rose" id="btnEmptyTimeline">+ Tambah Momen Pertama</button>
        </div>
      `;
      document.getElementById('btnEmptyTimeline')?.addEventListener('click', openAddModal);
      return;
    }

    const html = App.state.timeline.map((item, idx) => `
      <li class="timeline-item stagger-item" style="--stagger:${idx % 6};">
        <span class="timeline-dot" aria-hidden="true"></span>
        <article class="timeline-card">
          <div class="timeline-card-top">
            <span class="timeline-tag">${escapeHTML(item.tag)}</span>
            <div class="timeline-actions">
              <button type="button" class="icon-action" data-edit-timeline="${escapeHTML(item.id)}" aria-label="Edit ${escapeHTML(item.title)}" title="Edit momen">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                </svg>
              </button>
              <button type="button" class="icon-action delete" data-delete-timeline="${escapeHTML(item.id)}" aria-label="Hapus ${escapeHTML(item.title)}" title="Hapus momen">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                  <path d="M10 11v6"></path>
                  <path d="M14 11v6"></path>
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                </svg>
              </button>
            </div>
          </div>
          <h3 class="timeline-title">${escapeHTML(item.title)}</h3>
          <p class="timeline-story">${escapeHTML(item.story)}</p>
        </article>
      </li>
    `).join('');

    container.innerHTML = `
      <div class="timeline-shell">
        <ol class="timeline-list">${html}</ol>
      </div>
    `;
  }

  function init() {
    const container = document.getElementById('timelineContainer');
    const modal = document.getElementById('modalTimeline');
    const form = document.getElementById('formTimeline');

    document.getElementById('btnAddTimeline').addEventListener('click', openAddModal);

    container.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-timeline]');
      if (editBtn) {
        const id = editBtn.getAttribute('data-edit-timeline');
        const item = App.state.timeline.find((t) => t.id === id);
        if (!item) return;
        document.getElementById('modalTimelineTitle').textContent = 'Edit Momen';
        document.getElementById('timelineEditId').value = item.id;
        document.getElementById('inputTimelineTag').value = item.tag;
        document.getElementById('inputTimelineTitle').value = item.title;
        document.getElementById('inputTimelineStory').value = item.story;
        App.ui.openModal(modal);
        return;
      }

      const delBtn = e.target.closest('[data-delete-timeline]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-timeline');
        const item = App.state.timeline.find((t) => t.id === id);
        if (!item) return;
        App.ui.askConfirm({
          title: 'Hapus Momen Ini?',
          message: `Momen "${item.title}" akan dihapus dari Cerita Kita.`,
          onConfirm: () => {
            App.state.timeline = App.state.timeline.filter((t) => t.id !== id);
            if (App.storage.saveState()) {
              render();
              App.ui.showToast('Momen berhasil dihapus.');
            }
          }
        });
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const tag = document.getElementById('inputTimelineTag').value.trim();
      const title = document.getElementById('inputTimelineTitle').value.trim();
      const story = document.getElementById('inputTimelineStory').value.trim();
      if (!tag || !title || !story) return;

      const editId = document.getElementById('timelineEditId').value;
      if (editId) {
        const target = App.state.timeline.find((t) => t.id === editId);
        if (target) {
          target.tag = tag;
          target.title = title;
          target.story = story;
        }
      } else {
        App.state.timeline.push({ id: App.ui.uid('tl'), tag, title, story });
      }

      if (App.storage.saveState()) {
        render();
        App.ui.closeModal(modal);
        App.ui.showToast(editId ? 'Momen berhasil diperbarui.' : 'Momen baru berhasil ditambahkan.');
      }
    });

    render();
  }

  App.timeline = { render, init };
})(window.LidyaAbel = window.LidyaAbel || {});
