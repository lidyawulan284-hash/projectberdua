(function (App) {
  'use strict';

  const STORAGE_KEY = 'lidya_abel_ruang_kita_v2';
  const LETTER_VERSION = 2;

  function makePlaceholderSvg(bgColor, textColor, label) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
        <rect width="600" height="600" fill="${bgColor}"/>
        <text x="50%" y="51%" dominant-baseline="middle" text-anchor="middle"
              font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif"
              font-size="42" font-weight="600" letter-spacing="0.5" fill="${textColor}">
          ${label}
        </text>
      </svg>
    `.trim();
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function getDefaultData() {
    return {
      anniversaryDate: '2024-02-14T19:00',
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
          tag: '14 FEBRUARI 2024',
          title: 'Hari Kita Memilih Bersama',
          story: 'Hari dimana kita resmi melangkah sebagai kita. Terima kasih sudah menjadi teman, pasangan, sekaligus rumah ternyamanku, Abel.'
        }
      ],
      gallery: [
        {
          id: 'ph-1',
          image: makePlaceholderSvg('#F2DDD9', '#AD6369', 'Abel &amp; Lidya 1'),
          caption: 'Senyum favoritku'
        },
        {
          id: 'ph-2',
          image: makePlaceholderSvg('#ECE4D8', '#6B625C', 'Abel &amp; Lidya 2'),
          caption: 'Sore yang tenang bersamamu'
        },
        {
          id: 'ph-3',
          image: makePlaceholderSvg('#F8E9E6', '#C0747B', 'Abel &amp; Lidya 3'),
          caption: 'Selalu jadi tempat pulang'
        }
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
      const gallery = Array.isArray(parsed.gallery)
        ? parsed.gallery.map((item) => {
            if (item && typeof item.image === 'string' && item.image.startsWith('data:image/svg+xml')) {
              return {
                ...item,
                image: item.image.replace(/Lidya%20%26amp%3B%20Abel/g, 'Abel%20%26amp%3B%20Lidya')
              };
            }
            return item;
          })
        : def.gallery;
      const hasLatestLetter = parsed.letterVersion === LETTER_VERSION && parsed.loveLetter && typeof parsed.loveLetter === 'object';
      return {
        anniversaryDate: typeof parsed.anniversaryDate === 'string' ? parsed.anniversaryDate : def.anniversaryDate,
        heartsEnabled: typeof parsed.heartsEnabled === 'boolean' ? parsed.heartsEnabled : true,
        letterVersion: LETTER_VERSION,
        timeline: Array.isArray(parsed.timeline) ? parsed.timeline : def.timeline,
        gallery,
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
      // Graceful fallback if localStorage is restricted in strict file:// or iframe mode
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
