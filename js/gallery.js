(function (App) {
  'use strict';

  const TILTS = ['-1.4deg', '1.4deg', '-1.1deg', '1.2deg'];
  let pendingPhotoDataUrl = '';
  let pendingVideoFile = null;
  let pendingVideoPreviewUrl = '';
  let pendingMediaType = 'image'; // 'image' | 'video'
  let quickReplaceTargetId = null;

  function isVideoFile(file) {
    if (!file) return false;
    return (file.type && file.type.startsWith('video/')) || /\.(mp4|webm|mov|m4v|ogg|ogv)$/i.test(file.name || '');
  }

  function isImageFile(file) {
    if (!file) return false;
    return (file.type && file.type.startsWith('image/')) || /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(file.name || '');
  }

  function compressImageFile(file, maxDimension = 960, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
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
          ctx.fillStyle = '#FFFFFF';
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

  function resetModalPreview() {
    if (pendingVideoPreviewUrl) {
      try { URL.revokeObjectURL(pendingVideoPreviewUrl); } catch {}
      pendingVideoPreviewUrl = '';
    }
    const preview = document.getElementById('uploadPreview');
    const previewImg = document.getElementById('uploadPreviewImg');
    const previewVid = document.getElementById('uploadPreviewVideo');
    if (preview) preview.classList.remove('visible');
    if (previewImg) {
      previewImg.style.display = 'none';
      previewImg.removeAttribute('src');
    }
    if (previewVid) {
      try { previewVid.pause(); } catch {}
      previewVid.style.display = 'none';
      previewVid.removeAttribute('src');
    }
  }

  function showModalImagePreview(src) {
    const preview = document.getElementById('uploadPreview');
    const previewImg = document.getElementById('uploadPreviewImg');
    const previewVid = document.getElementById('uploadPreviewVideo');
    if (previewVid) {
      try { previewVid.pause(); } catch {}
      previewVid.style.display = 'none';
    }
    if (previewImg) {
      previewImg.src = src;
      previewImg.style.display = 'block';
    }
    if (preview) preview.classList.add('visible');
  }

  function showModalVideoPreview(url) {
    const preview = document.getElementById('uploadPreview');
    const previewImg = document.getElementById('uploadPreviewImg');
    const previewVid = document.getElementById('uploadPreviewVideo');
    if (previewImg) previewImg.style.display = 'none';
    if (previewVid) {
      previewVid.src = url;
      previewVid.style.display = 'block';
      previewVid.play?.().catch(() => {});
    }
    if (preview) preview.classList.add('visible');
  }

  function openAddModal(mode = 'photo') {
    const isVideoMode = mode === 'video';
    document.getElementById('modalPhotoTitle').textContent = isVideoMode
      ? 'Tambah Video Kenangan'
      : 'Tambah Foto Polaroid';
    document.getElementById('photoEditId').value = '';
    pendingPhotoDataUrl = '';
    pendingVideoFile = null;
    pendingMediaType = isVideoMode ? 'video' : 'image';

    const fileInput = document.getElementById('inputPhotoFile');
    fileInput.value = '';
    fileInput.accept = isVideoMode ? 'video/*' : 'image/*,video/*';

    resetModalPreview();
    document.getElementById('inputPhotoCaption').value = '';
    const layoutSelect = document.getElementById('inputPhotoLayout');
    if (layoutSelect) layoutSelect.value = 'auto';
    document.getElementById('photoError').classList.remove('visible');
    App.ui.openModal(document.getElementById('modalPhoto'));
  }

  function applyCardLayoutClass(cardEl, layout, naturalW, naturalH) {
    cardEl.classList.remove('is-landscape', 'is-square');
    if (layout === 'landscape') {
      cardEl.classList.add('is-landscape');
      return;
    }
    if (layout === 'square') {
      cardEl.classList.add('is-square');
      return;
    }
    if (layout === 'portrait') return;

    if (naturalW > 0 && naturalH > 0) {
      const ratio = naturalW / naturalH;
      if (ratio >= 1.18) {
        cardEl.classList.add('is-landscape');
      } else if (ratio >= 0.92) {
        cardEl.classList.add('is-square');
      }
    }
  }

  function render() {
    const container = document.getElementById('polaroidContainer');
    const { escapeHTML } = App.ui;

    if (!App.state.gallery.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Galeri kenangan masih kosong. Tambahkan foto atau video pertama kalian berdua.</p>
          <button type="button" class="btn btn-white" id="btnEmptyPhoto">+ Tambah Foto / Video</button>
        </div>
      `;
      document.getElementById('btnEmptyPhoto')?.addEventListener('click', () => openAddModal('photo'));
      return;
    }

    const html = App.state.gallery.map((item, idx) => {
      const isVideo = item.mediaType === 'video';
      const layout = item.layout || 'auto';
      const layoutClass = layout === 'landscape' ? ' is-landscape' : layout === 'square' ? ' is-square' : '';

      const mediaMarkup = isVideo
        ? `
          <video ${item.videoSrc ? `src="${escapeHTML(item.videoSrc)}"` : ''} data-gallery-video="${escapeHTML(item.mediaKey || '')}" muted loop playsinline autoplay preload="metadata"></video>
          <span class="polaroid-video-badge" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Video
          </span>
          <span class="polaroid-play-center" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-left:2px;"><path d="M8 5v14l11-7z"/></svg>
          </span>
        `
        : `<img src="${item.image}" alt="${escapeHTML(item.caption)}" loading="lazy" />`;

      return `
      <figure class="polaroid-card stagger-item${layoutClass}" data-photo-card="${escapeHTML(item.id)}" data-photo-layout="${escapeHTML(layout)}" style="--tilt:${TILTS[idx % TILTS.length]}; --stagger:${idx % 6};">
        <div class="polaroid-photo-wrap">
          <button type="button" class="polaroid-photo-trigger" data-view-photo="${escapeHTML(item.id)}" aria-label="${isVideo ? 'Putar video' : 'Perbesar foto'}: ${escapeHTML(item.caption)}">
            ${mediaMarkup}
          </button>

          <div class="polaroid-manage">
            <button type="button" class="icon-action" data-toggle-layout="${escapeHTML(item.id)}" aria-label="Ubah bentuk bingkai Landscape atau Potret" title="Ubah Landscape / Potret">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="6" width="20" height="12" rx="2"></rect>
              </svg>
            </button>
            <button type="button" class="icon-action" data-edit-photo="${escapeHTML(item.id)}" aria-label="Edit ${escapeHTML(item.caption)}" title="Edit caption &amp; media">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
              </svg>
            </button>
            <button type="button" class="icon-action delete" data-delete-photo="${escapeHTML(item.id)}" aria-label="Hapus ${escapeHTML(item.caption)}" title="Hapus">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
              </svg>
            </button>
          </div>

          <button type="button" class="polaroid-camera-btn" data-replace-photo="${escapeHTML(item.id)}" aria-label="Ganti foto atau video dari perangkat" title="Ganti foto / video">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
          </button>
        </div>

        <figcaption>
          <button type="button" class="polaroid-caption-btn" data-edit-photo="${escapeHTML(item.id)}" title="Klik untuk ubah caption">
            ${escapeHTML(item.caption)}
          </button>
        </figcaption>
      </figure>
      `;
    }).join('');

    container.innerHTML = `<div class="polaroid-grid">${html}</div>`;

    // Hydrate video blobs from IndexedDB + auto-detect aspect ratios
    container.querySelectorAll('.polaroid-card').forEach((cardEl) => {
      const layout = cardEl.getAttribute('data-photo-layout') || 'auto';
      const imgEl = cardEl.querySelector('img');
      const vidEl = cardEl.querySelector('video[data-gallery-video]');

      if (imgEl && layout === 'auto') {
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          applyCardLayoutClass(cardEl, 'auto', imgEl.naturalWidth, imgEl.naturalHeight);
        } else {
          imgEl.addEventListener('load', () => applyCardLayoutClass(cardEl, 'auto', imgEl.naturalWidth, imgEl.naturalHeight), { once: true });
        }
      }

      if (vidEl) {
        const key = vidEl.getAttribute('data-gallery-video');
        const onMeta = () => {
          if (layout === 'auto') {
            applyCardLayoutClass(cardEl, 'auto', vidEl.videoWidth, vidEl.videoHeight);
          }
          vidEl.play?.().catch(() => {});
        };
        if (vidEl.getAttribute('src')) {
          if (vidEl.readyState >= 1) onMeta();
          else vidEl.addEventListener('loadedmetadata', onMeta, { once: true });
        } else if (key && App.mediaDb) {
          App.mediaDb.getUrl(key).then((url) => {
            if (!url) return;
            vidEl.src = url;
            vidEl.addEventListener('loadedmetadata', onMeta, { once: true });
          });
        }
      }
    });

    if (App.music && typeof App.music.refreshPhotos === 'function') {
      App.music.refreshPhotos();
    }
  }

  function init() {
    const container = document.getElementById('polaroidContainer');
    const quickInput = document.getElementById('quickReplaceFileInput');
    const modalPhoto = document.getElementById('modalPhoto');
    const formPhoto = document.getElementById('formPhoto');
    const inputFile = document.getElementById('inputPhotoFile');
    const dropzone = document.getElementById('uploadDropzone');
    const photoError = document.getElementById('photoError');

    const modalLightbox = document.getElementById('modalLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.getElementById('btnAddPhoto')?.addEventListener('click', () => openAddModal('photo'));
    document.getElementById('btnAddVideo')?.addEventListener('click', () => openAddModal('video'));

    // 1-click camera button replacement (supports both photo & video!)
    quickInput.addEventListener('change', async () => {
      const file = quickInput.files && quickInput.files[0];
      quickInput.value = '';
      if (!file || !quickReplaceTargetId) return;

      const isImg = isImageFile(file);
      const isVid = isVideoFile(file);
      if (!isImg && !isVid) {
        App.ui.showToast('Mohon pilih berkas foto atau video (JPG, PNG, MP4, WebM).', true);
        return;
      }

      const targetId = quickReplaceTargetId;
      quickReplaceTargetId = null;

      try {
        const prev = [...App.state.gallery];
        const existing = App.state.gallery.find((p) => p.id === targetId);

        if (isVid) {
          const mediaKey = existing?.mediaKey || App.ui.uid('galvid');
          await App.mediaDb.put(mediaKey, file);
          App.state.gallery = App.state.gallery.map((p) =>
            p.id === targetId ? { ...p, mediaType: 'video', mediaKey, videoSrc: '', image: '', layout: 'auto' } : p
          );
        } else {
          if (existing?.mediaKey) await App.mediaDb.remove(existing.mediaKey);
          const dataUrl = await compressImageFile(file);
          App.state.gallery = App.state.gallery.map((p) =>
            p.id === targetId ? { ...p, mediaType: 'image', mediaKey: '', videoSrc: '', image: dataUrl, layout: 'auto' } : p
          );
        }

        if (App.storage.saveState()) {
          render();
          App.ui.showToast(isVid ? 'Video Polaroid berhasil diganti.' : 'Foto Polaroid berhasil diganti.');
        } else {
          App.state.gallery = prev;
        }
      } catch {
        App.ui.showToast('Gagal memuat berkas dari perangkat.', true);
      }
    });

    async function handleModalFileSelect(file) {
      if (!file) return;
      const isImg = isImageFile(file);
      const isVid = isVideoFile(file);
      if (!isImg && !isVid) {
        photoError.textContent = 'Mohon pilih berkas foto (JPG/PNG/WebP) atau video (MP4/WebM/MOV).';
        photoError.classList.add('visible');
        return;
      }
      photoError.classList.remove('visible');

      if (isVid) {
        pendingMediaType = 'video';
        pendingVideoFile = file;
        pendingPhotoDataUrl = '';
        if (pendingVideoPreviewUrl) {
          try { URL.revokeObjectURL(pendingVideoPreviewUrl); } catch {}
        }
        pendingVideoPreviewUrl = URL.createObjectURL(file);
        showModalVideoPreview(pendingVideoPreviewUrl);
      } else {
        try {
          pendingMediaType = 'image';
          pendingVideoFile = null;
          pendingPhotoDataUrl = await compressImageFile(file);
          showModalImagePreview(pendingPhotoDataUrl);
        } catch {
          photoError.textContent = 'Gagal membaca berkas gambar.';
          photoError.classList.add('visible');
        }
      }
    }

    inputFile.addEventListener('change', () => {
      if (inputFile.files && inputFile.files[0]) {
        handleModalFileSelect(inputFile.files[0]);
      }
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleModalFileSelect(file);
    });

    container.addEventListener('click', async (e) => {
      const toggleLayoutBtn = e.target.closest('[data-toggle-layout]');
      if (toggleLayoutBtn) {
        const id = toggleLayoutBtn.getAttribute('data-toggle-layout');
        const cardEl = container.querySelector(`.polaroid-card[data-photo-card="${id}"]`);
        const isCurrentlyLandscape = cardEl && cardEl.classList.contains('is-landscape');
        const nextLayout = isCurrentlyLandscape ? 'portrait' : 'landscape';

        App.state.gallery = App.state.gallery.map((p) =>
          p.id === id ? { ...p, layout: nextLayout } : p
        );
        if (App.storage.saveState()) {
          render();
          App.ui.showToast(nextLayout === 'landscape' ? 'Bingkai diubah ke Landscape.' : 'Bingkai diubah ke Potret.');
        }
        return;
      }

      const replaceBtn = e.target.closest('[data-replace-photo]');
      if (replaceBtn) {
        quickReplaceTargetId = replaceBtn.getAttribute('data-replace-photo');
        quickInput.click();
        return;
      }

      const editBtn = e.target.closest('[data-edit-photo]');
      if (editBtn) {
        const id = editBtn.getAttribute('data-edit-photo');
        const item = App.state.gallery.find((p) => p.id === id);
        if (!item) return;

        document.getElementById('modalPhotoTitle').textContent = item.mediaType === 'video'
          ? 'Edit Video Kenangan'
          : 'Edit Foto Polaroid';
        document.getElementById('photoEditId').value = item.id;
        inputFile.value = '';
        inputFile.accept = 'image/*,video/*';
        pendingVideoFile = null;
        pendingMediaType = item.mediaType === 'video' ? 'video' : 'image';
        pendingPhotoDataUrl = item.image || '';

        resetModalPreview();
        if (pendingMediaType === 'video') {
          const url = item.videoSrc || (item.mediaKey && App.mediaDb ? await App.mediaDb.getUrl(item.mediaKey) : null);
          if (url) showModalVideoPreview(url);
        } else if (item.image) {
          showModalImagePreview(item.image);
        }

        document.getElementById('inputPhotoCaption').value = item.caption;
        const layoutSelect = document.getElementById('inputPhotoLayout');
        if (layoutSelect) layoutSelect.value = item.layout || 'auto';
        photoError.classList.remove('visible');
        App.ui.openModal(modalPhoto);
        return;
      }

      const delBtn = e.target.closest('[data-delete-photo]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-photo');
        const item = App.state.gallery.find((p) => p.id === id);
        if (!item) return;
        App.ui.askConfirm({
          title: item.mediaType === 'video' ? 'Hapus Video Ini?' : 'Hapus Foto Polaroid?',
          message: `"${item.caption}" akan dihapus dari Galeri Kenangan.`,
          onConfirm: async () => {
            if (item.mediaKey && App.mediaDb) {
              await App.mediaDb.remove(item.mediaKey);
            }
            App.state.gallery = App.state.gallery.filter((p) => p.id !== id);
            if (App.storage.saveState()) {
              render();
              App.ui.showToast('Item berhasil dihapus.');
            }
          }
        });
        return;
      }

      const viewBtn = e.target.closest('[data-view-photo]');
      if (viewBtn) {
        const id = viewBtn.getAttribute('data-view-photo');
        const item = App.state.gallery.find((p) => p.id === id);
        if (!item) return;

        lightboxCaption.textContent = item.caption;
        if (item.mediaType === 'video') {
          const url = item.videoSrc || (item.mediaKey && App.mediaDb ? await App.mediaDb.getUrl(item.mediaKey) : null);
          if (!url) {
            App.ui.showToast('Berkas video tidak ditemukan di penyimpanan browser.', true);
            return;
          }
          lightboxImg.style.display = 'none';
          lightboxVideo.style.display = 'block';
          lightboxVideo.src = url;
          lightboxVideo.currentTime = 0;
          App.ui.openModal(modalLightbox);
          lightboxVideo.play?.().catch(() => {});
        } else {
          try { lightboxVideo.pause(); } catch {}
          lightboxVideo.style.display = 'none';
          lightboxImg.style.display = 'block';
          lightboxImg.src = item.image;
          lightboxImg.alt = item.caption;
          App.ui.openModal(modalLightbox);
        }
      }
    });

    formPhoto.addEventListener('submit', async (e) => {
      e.preventDefault();
      const caption = document.getElementById('inputPhotoCaption').value.trim();
      const layoutSelect = document.getElementById('inputPhotoLayout');
      const layout = layoutSelect ? layoutSelect.value : 'auto';
      const editId = document.getElementById('photoEditId').value;
      const existing = editId ? App.state.gallery.find((p) => p.id === editId) : null;

      const hasMedia = pendingMediaType === 'video'
        ? Boolean(pendingVideoFile || (existing && existing.mediaType === 'video' && (existing.videoSrc || existing.mediaKey)))
        : Boolean(pendingPhotoDataUrl);

      if (!hasMedia) {
        photoError.textContent = 'Silakan pilih satu foto atau video terlebih dahulu.';
        photoError.classList.add('visible');
        return;
      }
      if (!caption) return;

      const prev = [...App.state.gallery];
      try {
        if (pendingMediaType === 'video') {
          let mediaKey = existing?.mediaKey || '';
          let videoSrc = existing?.videoSrc || '';
          if (pendingVideoFile) {
            mediaKey = mediaKey || App.ui.uid('galvid');
            videoSrc = '';
            await App.mediaDb.put(mediaKey, pendingVideoFile);
          }
          if (editId) {
            App.state.gallery = App.state.gallery.map((p) =>
              p.id === editId ? { ...p, mediaType: 'video', mediaKey, videoSrc, image: '', caption, layout } : p
            );
          } else {
            App.state.gallery.push({
              id: App.ui.uid('ph'),
              mediaType: 'video',
              mediaKey,
              videoSrc,
              image: '',
              caption,
              layout
            });
          }
        } else {
          if (existing?.mediaKey && App.mediaDb) {
            await App.mediaDb.remove(existing.mediaKey);
          }
          if (editId) {
            App.state.gallery = App.state.gallery.map((p) =>
              p.id === editId ? { ...p, mediaType: 'image', mediaKey: '', videoSrc: '', image: pendingPhotoDataUrl, caption, layout } : p
            );
          } else {
            App.state.gallery.push({
              id: App.ui.uid('ph'),
              mediaType: 'image',
              image: pendingPhotoDataUrl,
              caption,
              layout
            });
          }
        }

        if (App.storage.saveState()) {
          render();
          App.ui.closeModal(modalPhoto);
          App.ui.showToast(
            editId
              ? 'Galeri kenangan berhasil diperbarui.'
              : (pendingMediaType === 'video' ? 'Video kenangan berhasil ditambahkan.' : 'Foto Polaroid baru ditambahkan.')
          );
        } else {
          App.state.gallery = prev;
        }
      } catch {
        App.state.gallery = prev;
        App.ui.showToast('Gagal menyimpan media ke penyimpanan browser.', true);
      }
    });

    render();
  }

  App.gallery = { render, init };
})(window.LidyaAbel = window.LidyaAbel || {});
