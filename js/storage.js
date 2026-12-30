(function (App) {
  'use strict';

  const STORAGE_KEY = 'abel_lidya_ruang_kita_v3';
  const LETTER_VERSION = 2;

  function getDefaultData() {
    return {
      anniversaryDate: '2026-01-14T00:00',
      heartsEnabled: true,
      letterVersion: LETTER_VERSION,
      timeline: [
        {
          id: 'tl-1',
          tag: 'AWAL PERTEMUAN',
          title: 'Hari Dimana Semuanya Dimulai',
          story: 'Masih ingat jelas obrolan pertama kita yang terasa ringan tapi langsung bikin aku merasa nyaman dan ingin mengenalmu lebih jauh.'
        },
        {
          id: 'tl-2',
          tag: 'MOMEN FAVORIT',
          title: 'Pertama Kali Pergi Berdua',
          story: 'Waktu berjalan terlalu cepat hari itu. Tawa kecilmu dan caramu bercerita jadi hal paling menyenangkan yang aku ingat.'
        },
        {
          id: 'tl-3',
          tag: '14 JANUARI 2026',
          title: 'Hari Kita Memilih Bersama',
          story: 'Hari dimana kita resmi melangkah sebagai kita. Terima kasih sudah menjadi teman, pasangan, sekaligus rumah ternyamanku.'
        }
      ],
      gallery: [
        { id: 'ph-1', mediaType: 'image', image: 'images/moments/foto-04.jpg', caption: 'Serasi pakai baju maroon', layout: 'landscape' },
        { id: 'ph-2', mediaType: 'image', image: 'images/moments/foto-01.jpg', caption: 'Dari kecil sampai akhirnya ketemu', layout: 'portrait' },
        { id: 'ph-3', mediaType: 'image', image: 'images/moments/foto-10.jpg', caption: 'Duduk berdua paling tenang', layout: 'portrait' },
        { id: 'ph-vid-1', mediaType: 'video', videoSrc: 'videos/video-1.mp4', image: '', caption: 'Momen bergerak kita #1', layout: 'auto' },
        { id: 'ph-4', mediaType: 'image', image: 'images/moments/foto-05.jpg', caption: 'Malam santai berdua', layout: 'landscape' },
        { id: 'ph-5', mediaType: 'image', image: 'images/moments/foto-02.jpg', caption: 'Mirror selfie hitam putih', layout: 'portrait' },
        { id: 'ph-6', mediaType: 'image', image: 'images/moments/foto-06.jpg', caption: 'Obrolan kecil yang selalu bikin ketawa', layout: 'landscape' },
        { id: 'ph-7', mediaType: 'image', image: 'images/moments/foto-11.jpg', caption: 'Hari seru di festival', layout: 'portrait' },
        { id: 'ph-vid-2', mediaType: 'video', videoSrc: 'videos/video-2.mp4', image: '', caption: 'Momen bergerak kita #2', layout: 'auto' },
        { id: 'ph-8', mediaType: 'image', image: 'images/moments/foto-08.jpg', caption: 'Nugas bareng ditemani minuman favorit', layout: 'landscape' },
        { id: 'ph-9', mediaType: 'image', image: 'images/moments/foto-03.jpg', caption: 'Selalu nyaman di dekatmu', layout: 'portrait' },
        { id: 'ph-10', mediaType: 'image', image: 'images/moments/foto-07.jpg', caption: 'Pose kompak kita', layout: 'landscape' },
        { id: 'ph-11', mediaType: 'image', image: 'images/moments/foto-13.jpg', caption: 'Gaya santai habis kuliah', layout: 'portrait' },
        { id: 'ph-12', mediaType: 'image', image: 'images/moments/foto-12.jpg', caption: 'Cermin merah di kedai favorit', layout: 'landscape' },
        { id: 'ph-vid-3', mediaType: 'video', videoSrc: 'videos/video-3.mp4', image: '', caption: 'Momen bergerak kita #3', layout: 'auto' },
        { id: 'ph-13', mediaType: 'image', image: 'images/moments/foto-09.jpg', caption: 'Tingkah random bareng kamu', layout: 'landscape' },
        { id: 'ph-14', mediaType: 'image', image: 'images/moments/foto-15.jpg', caption: 'Lucu bareng tanpa jaim', layout: 'portrait' },
        { id: 'ph-15', mediaType: 'image', image: 'images/moments/foto-14.jpg', caption: 'Singgah sebentar buat ngopi', layout: 'landscape' },
        { id: 'ph-16', mediaType: 'image', image: 'images/moments/foto-17.jpg', caption: 'Dari sudut cermin yang beda', layout: 'portrait' },
        { id: 'ph-17', mediaType: 'image', image: 'images/moments/foto-16.jpg', caption: 'Momen receh malam hari', layout: 'landscape' },
        { id: 'ph-18', mediaType: 'image', image: 'images/moments/foto-18.jpg', caption: 'Jalan-jalan sore di mall', layout: 'landscape' }
      ],
      flipCards: [
        {
          id: 'fc-1',
          front: 'Caramu Mendengarkan',
          back: 'Kamu selalu menyimak cerita kecilku tentang hari-hari biasa seolah setiap detailnya benar-benar berarti. Itu selalu bikin hatiku hangat.'
        },
        {
          id: 'fc-2',
          front: 'Senyummu',
          back: 'Setiap kali hari terasa berat dan melelahkan, satu senyuman darimu selalu jadi obat paling ampuh untuk mengembalikan tenangnya hariku.'
        },
        {
          id: 'fc-3',
          front: 'Rasa Aman',
          back: 'Di dekatmu, aku tidak pernah harus berpura-pura jadi orang lain. Kamu membuatku merasa diterima, dipahami, dan pulang sepenuhnya.'
        },
        {
          id: 'fc-4',
          front: 'Perhatian Kecil',
          back: 'Hal-hal sederhana seperti menanyakan sudah makan atau belum, mengingat hal favoritku, dan selalu sabar menjagaku adalah hal yang paling kusayang.'
        },
        {
          id: 'fc-5',
          front: 'Tawa Kita Berdua',
          back: 'Momen paling sederhana sekalipun selalu terasa istimewa setiap kali kita menertawakan candaan kecil sampai lupa waktu.'
        },
        {
          id: 'fc-6',
          front: 'Doaku Untukmu',
          back: 'Semoga langkahmu selalu dimudahkan, hatimu selalu hangat, dan semoga kita terus punya banyak hari indah lagi untuk dilewati bersama.'
        }
      ],
      loveLetter: {
        salutation: 'Untuk kita berdua — Abel & Lidya,',
        body: 'Terima kasih sudah sama-sama memilih untuk bertahan, belajar, dan bertumbuh sejauh ini. Tidak setiap hari akan berjalan mudah, dan mungkin akan ada masa di mana kita lelah, sibuk, atau berbeda pendapat. Tapi semoga di setiap hari seperti itu, kita selalu ingat untuk saling mendengar, saling menurunkan ego, dan kembali ke pelukan yang sama.\n\nTetap semangat untuk semua hal yang sedang kita perjuangkan sekarang—baik itu mimpi masing-masing maupun rencana kita bersama. Apa pun yang terjadi di luar sana, jangan pernah merasa sendirian, karena kita selalu punya satu sama lain sebagai tempat pulang paling nyaman.\n\nSemoga kita selalu langgeng, tetap jadi tim yang kompak, terus menjaga komunikasi dengan baik, dan bisa merayakan lebih banyak tahun, cerita, dan pencapaian bersama-sama. Terima kasih sudah jadi rumah untuk satu sama lain.',
        signature: 'Selalu bersama, Abel & Lidya'
      }
    };
  }

  function safeReadStorage() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function loadState() {
    const def = getDefaultData();
    try {
      const raw = safeReadStorage();
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const hasLatestLetter = parsed.letterVersion === LETTER_VERSION && parsed.loveLetter && typeof parsed.loveLetter === 'object';
      return {
        anniversaryDate: typeof parsed.anniversaryDate === 'string' ? parsed.anniversaryDate : def.anniversaryDate,
        heartsEnabled: typeof parsed.heartsEnabled === 'boolean' ? parsed.heartsEnabled : true,
        letterVersion: LETTER_VERSION,
        timeline: Array.isArray(parsed.timeline) ? parsed.timeline : def.timeline,
        gallery: Array.isArray(parsed.gallery) ? parsed.gallery : def.gallery,
        flipCards: Array.isArray(parsed.flipCards) ? parsed.flipCards : def.flipCards,
        loveLetter: hasLatestLetter
          ? {
              salutation: parsed.loveLetter.salutation ?? def.loveLetter.salutation,
              body: parsed.loveLetter.body ?? def.loveLetter.body,
              signature: parsed.loveLetter.signature ?? def.loveLetter.signature
            }
          : def.loveLetter
      };
    } catch {
      return def;
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(App.state));
      return true;
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        if (App.ui && App.ui.showToast) {
          App.ui.showToast('Penyimpanan browser penuh. Hapus foto lama atau pilih foto berukuran lebih kecil.', true);
        }
        return false;
      }
      return true;
    }
  }

  App.storage = {
    STORAGE_KEY,
    getDefaultData,
    loadState,
    saveState
  };

  App.state = loadState();
  saveState();
})(window.LidyaAbel = window.LidyaAbel || {});
