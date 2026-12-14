/*
 * SyncFlow study — all respondent-facing copy (Bahasa Indonesia).
 * Review the translation here; layout and logic live in app.js.
 *
 * CONTROL RULES baked into this copy:
 *  - No subscription tier / plan name anywhere ("Pro", "Basic", upgrade, price).
 *    Every respondent is simply "a SyncFlow subscriber".
 *  - Low and High AI replies use the same opening, the same verb ("menangani"),
 *    the same 2-step structure, and matched word counts.
 *  - AI-Only and AI-First closing lines are matched at 17 words each.
 *  - No deadline or urgency cue in either scenario.
 */
(function () {
  var R = (window.SYNCFLOW_CONFIG && window.SYNCFLOW_CONFIG.researcher) || {};

  window.SYNCFLOW_CONTENT = {
    common: {
      studyTag: 'Studi Penelitian Skripsi · APU',
      stepLabel: function (n, total) { return 'Langkah ' + n + ' dari ' + total; },
      brand: 'SyncFlow'
    },

    consent: {
      eyebrow: 'Informasi & persetujuan',
      title: 'Penelitian tentang Layanan Bantuan Pelanggan pada Aplikasi Produktivitas Berlangganan',
      intro: 'Anda diundang untuk berpartisipasi dalam penelitian skripsi sarjana mengenai cara konsumen Generasi Z di Indonesia menilai layanan bantuan pelanggan pada aplikasi produktivitas berlangganan.',
      facts: [
        { label: 'Peneliti', value: R.name },
        { label: 'Pembimbing', value: R.supervisor },
        { label: 'Program studi', value: R.program },
        { label: 'Perkiraan durasi', value: '± 8–10 menit' }
      ],
      points: [
        'Penelitian terdiri dari dua bagian: <b>simulasi singkat aplikasi</b>, lalu <b>kuesioner</b> di Google Form.',
        'Partisipasi bersifat sukarela. Anda dapat berhenti kapan saja tanpa konsekuensi apa pun.',
        'Penelitian ini anonim. Kami tidak meminta nama, email, atau nomor telepon Anda.',
        'Data hanya digunakan untuk keperluan akademik dan dilaporkan secara keseluruhan (agregat).',
        'Tidak ada jawaban benar atau salah. Kami tertarik pada pendapat jujur Anda.'
      ],
      contact: 'Pertanyaan mengenai penelitian ini dapat dikirim ke <b>' + R.email + '</b>.',
      agreeLabel: 'Saya berusia 18 tahun atau lebih, telah membaca informasi di atas, dan bersedia berpartisipasi.',
      accept: 'Setuju & lanjutkan',
      decline: 'Tidak bersedia'
    },

    declined: {
      title: 'Terima kasih atas waktu Anda',
      text: 'Anda memilih untuk tidak berpartisipasi. Tidak ada data yang dikumpulkan. Anda dapat menutup halaman ini.',
      back: 'Saya berubah pikiran'
    },

    instructions: {
      eyebrow: 'Sebelum mulai',
      title: 'Bayangkan Anda adalah pengguna SyncFlow',
      aboutTitle: 'Tentang SyncFlow',
      about: 'SyncFlow adalah aplikasi produktivitas berbasis langganan, mirip Canva, Notion, atau Google One, untuk menyimpan, menyinkronkan, dan berbagi file bersama tim. Bayangkan Anda sudah berlangganan SyncFlow selama beberapa bulan dan rutin memakainya untuk proyek tim.',
      aiTitle: 'Tentang SyncFlow AI',
      ai: 'SyncFlow AI adalah asisten bantuan pelanggan otomatis yang dilatih menggunakan dokumentasi bantuan dan panduan pemecahan masalah resmi SyncFlow. Asisten ini aktif 24 jam dan merespons dengan mencocokkan kendala Anda dengan panduan pengaturan serta daftar langkah diagnosis yang tersedia.',
      stepsTitle: 'Cara kerja simulasi',
      steps: [
        { title: 'Baca situasinya', text: 'Anda akan melihat situasi yang sedang Anda alami di aplikasi SyncFlow.' },
        { title: 'Buka layanan bantuan', text: 'Ketuk tombol <b>Bantuan</b>, lalu ketuk pertanyaan yang sudah disediakan. Anda <b>tidak perlu mengetik</b> apa pun.' },
        { title: 'Baca balasannya dengan saksama', text: 'Perhatikan balasan dan tampilan layanan bantuan. Setelah simulasi berakhir, Anda akan diarahkan ke kuesioner.' }
      ],
      note: 'SyncFlow adalah merek fiktif yang dibuat khusus untuk penelitian ini.',
      start: 'Mulai simulasi'
    },

    scenarioCommon: {
      eyebrow: 'Situasi Anda',
      hint: 'Anda memutuskan untuk menghubungi layanan bantuan SyncFlow.',
      openHelp: 'Buka Bantuan SyncFlow'
    },

    scenario: {
      low: {
        title: 'Membagikan folder ke klien',
        narrative: 'Anda ingin membagikan folder tim <b>Kampanye Q3</b> kepada klien agar mereka dapat melihat file tanpa bisa mengubahnya. Klien juga meminta beberapa rekannya ikut melihat. Anda belum tahu cara mengaktifkan tautan hanya-lihat, dan ingin memastikan berapa banyak tamu yang boleh diundang di langganan Anda.',
        listLabel: 'Yang ingin Anda lakukan',
        list: ['Mengaktifkan tautan hanya-lihat', 'Mengecek batas jumlah tamu'],
        listType: 'todo'
      },
      high: {
        title: 'Konflik sinkronisasi folder tim',
        narrative: 'Sejak pembaruan aplikasi kemarin, folder tim <b>Kampanye Q3</b> menampilkan versi file yang berbeda di laptop Anda, ponsel Rani, dan tablet Dimas. Muncul pesan <b>error #409</b> (izin akses tidak cocok). Anda sudah mencoba langkah di halaman FAQ, tetapi masalahnya tetap ada.',
        listLabel: 'Langkah FAQ yang sudah dicoba',
        list: ['Keluar & masuk ulang akun', 'Sinkronisasi ulang manual', 'Hapus cache aplikasi'],
        listType: 'failed'
      }
    },

    mockup: {
      url: 'app.syncflow.id/tim-kreatif/kampanye-q3',
      workspace: 'Tim Kreatif',
      nav: ['Beranda', 'Folder Bersama', 'Dokumen Saya', 'Anggota Tim', 'Pengaturan'],
      help: 'Bantuan',
      crumbsParent: 'Folder Bersama',
      folder: 'Kampanye Q3',
      folderMeta: 'Folder bersama · 4 anggota',
      search: 'Cari file…',
      share: 'Bagikan',
      cols: ['Nama', 'Diubah oleh', 'Terakhir diubah', 'Status'],
      status: { ok: 'Tersinkron', conflict: 'Konflik versi', error: 'Error #409' },
      files: [
        { name: 'Brief_Kampanye_Q3.docx', kind: 'doc', by: 'Anda', time: 'Hari ini, 09.12', high: 'conflict' },
        { name: 'Moodboard_Visual.fig', kind: 'design', by: 'Rani', time: 'Hari ini, 09.40', high: 'conflict' },
        { name: 'Jadwal_Konten.xlsx', kind: 'sheet', by: 'Dimas', time: 'Kemarin, 17.05', high: 'error' },
        { name: 'Naskah_Video_v3.docx', kind: 'doc', by: 'Anda', time: 'Kemarin, 15.22', high: 'ok' },
        { name: 'Logo_Final.png', kind: 'image', by: 'Rani', time: '2 hari lalu', high: 'ok' }
      ],
      low: {
        title: 'Bagikan “Kampanye Q3”',
        sub: 'Atur siapa yang dapat melihat folder ini',
        rows: [
          { title: 'Tautan hanya-lihat', sub: 'Orang dengan tautan dapat melihat, tetapi tidak dapat mengubah file', control: 'toggle' },
          { title: 'Tamu dari luar tim', sub: 'Belum ada tamu yang diundang', control: 'pill', pill: '0 tamu' }
        ]
      },
      high: {
        title: 'Konflik sinkronisasi di 3 perangkat',
        sub: 'Error #409 · Izin akses tidak cocok setelah pembaruan v4.2',
        devices: [
          { icon: 'laptop', name: 'Laptop Anda', meta: 'Versi hari ini, 09.12', status: 'conflict' },
          { icon: 'phone', name: 'Ponsel Rani', meta: 'Versi hari ini, 09.40', status: 'conflict' },
          { icon: 'tablet', name: 'Tablet Dimas', meta: 'Sinkron terakhir kemarin', status: 'error' }
        ],
        triedLabel: 'Langkah FAQ yang sudah dicoba',
        failed: 'Tidak berhasil'
      }
    },

    chat: {
      name: 'SyncFlow AI',
      sub: 'Asisten bantuan otomatis',
      today: 'Hari ini',
      greeting: 'Halo! Saya SyncFlow AI, asisten bantuan otomatis SyncFlow. Ceritakan kendala Anda, saya siap membantu.',
      tapLabel: 'Ketuk pertanyaan di bawah untuk mengirim',
      composer: 'Mengetik dinonaktifkan dalam simulasi ini',
      close: 'Tutup bantuan',
      issue: {
        low: 'Bagaimana cara mengaktifkan tautan hanya-lihat untuk folder proyek saya, dan berapa batas jumlah tamu yang diizinkan di langganan saya?',
        high: 'File di folder tim saya bentrok antarversi di 3 perangkat, muncul error #409 setelah pembaruan, dan langkah FAQ tidak berhasil.'
      },
      planIntro: 'Baik, saya mengerti. Untuk menangani permintaan Anda, saya akan:',
      plan: {
        low: [
          'Memberikan panduan langkah demi langkah untuk mengaktifkan tautan hanya-lihat pada folder Anda.',
          'Menampilkan aturan resmi batas jumlah tamu untuk langganan Anda.'
        ],
        high: [
          'Memandu Anda melalui pertanyaan pemecahan masalah otomatis untuk setiap perangkat yang terdampak.',
          'Mencocokkan kode error Anda dengan panduan resmi masalah sinkronisasi.'
        ]
      },
      closing: {
        aiOnly: 'Seluruh proses bantuan untuk permintaan ini akan ditangani langsung oleh saya di obrolan ini. Siap untuk melanjutkan?',
        aiFirst: 'Jika diperlukan, Anda juga dapat beralih ke spesialis manusia kapan saja selama obrolan ini. Siap untuk melanjutkan?'
      },
      endTitle: 'Simulasi berakhir di sini',
      endText: 'Anda tidak perlu membalas. Bagian simulasi selesai, tetapi penelitian masih berlanjut ke kuesioner.',
      next: 'Lanjut ke langkah terakhir'
    },

    // Independent variable: support arrangement banner (same size and style in both).
    support: {
      aiOnly: {
        title: 'Bantuan otomatis oleh AI',
        text: 'Layanan bantuan SyncFlow ditangani sepenuhnya oleh AI. Agen manusia tidak tersedia.',
        tag: 'Khusus AI'
      },
      aiFirst: {
        title: 'AI + spesialis manusia',
        text: 'Mulai dengan AI. Anda dapat beralih ke spesialis manusia kapan saja.',
        button: 'Hubungi spesialis'
      }
    },

    escalation: {
      title: 'Simulasi berhenti di sini',
      text: 'Dalam layanan sebenarnya, Anda akan dihubungkan dengan spesialis manusia SyncFlow. Untuk keperluan penelitian ini, simulasi berakhir pada titik ini.',
      callout: '<b>Penelitian belum selesai.</b> Anda akan diarahkan ke kuesioner sebagai langkah terakhir.',
      next: 'Lanjut ke langkah terakhir',
      back: 'Kembali ke obrolan'
    },

    handoff: {
      eyebrow: 'Langkah terakhir',
      title: 'Bagian simulasi selesai',
      alertTitle: 'Penelitian belum selesai.',
      alertText: 'Masih ada satu langkah terakhir: kuesioner singkat di Google Form (± 5–7 menit).',
      bullets: [
        'Jawablah berdasarkan <b>situasi dan layanan bantuan SyncFlow</b> yang baru saja Anda lihat.',
        'Kuesioner akan terbuka di halaman ini. Pastikan Anda menekan tombol <b>Kirim</b> di akhir kuesioner.',
        'Jawaban Anda baru tercatat setelah kuesioner dikirim.'
      ],
      button: 'Buka kuesioner',
      foot: 'Terima kasih telah berpartisipasi sejauh ini.',
      missingForm: 'Tautan kuesioner untuk skenario ini belum diatur. Peneliti: isi URL Google Form di config.js.'
    }
  };
})();
