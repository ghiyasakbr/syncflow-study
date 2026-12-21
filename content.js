/*
 * SyncFlow study — all respondent-facing copy (English default + Bahasa Indonesia).
 * Review wording here; layout and logic live in app.js.
 *
 * CONTROL RULES baked into BOTH languages:
 *  - Cell numbering matches Live Google Doc & Chapter 3 Table 3.2:
 *      1 = AI-Only  x Low
 *      2 = AI-First x Low
 *      3 = AI-Only  x High
 *      4 = AI-First x High
 *  - No subscription tier / plan name anywhere ("Pro", "Basic", upgrade, price).
 *    Every respondent is simply a SyncFlow subscriber.
 *  - No financial-loss or urgent-deadline cues in either scenario.
 *  - English matched word counts:
 *      Issue prompt:   20 words (Low) vs 20 words (High)
 *      2-step AI plan: 29 words (Low) vs 29 words (High) [16 + 13 each]
 *      Closing line:   16 words (AI-Only) vs 16 words (AI-First)
 *      Support banner: 13 words (AI-Only) vs 13 words (AI-First)
 *  - Indonesian matched word counts:
 *      Issue prompt:   20 words (Low) vs 20 words (High)
 *      2-step AI plan: 21 words (Low) vs 21 words (High) [12 + 9 each]
 *      Closing line:   17 words (AI-Only) vs 17 words (AI-First)
 */
(function () {
  var R = (window.SYNCFLOW_CONFIG && window.SYNCFLOW_CONFIG.researcher) || {};

  window.SYNCFLOW_CONTENT = {
    en: {
      pageTitle: 'Customer Support Study · SyncFlow',
      common: {
        studyTag: 'Undergraduate Thesis Study · APU',
        stepLabel: function (n, total) { return 'Step ' + n + ' of ' + total; },
        brand: 'SyncFlow',
        yes: 'Yes',
        no: 'No',
        previewTitle: 'Preview',
        previewCell: 'Cell ',
        cells: {
          1: 'AI-Only × Low',
          2: 'AI-First × Low',
          3: 'AI-Only × High',
          4: 'AI-First × High'
        }
      },

      consent: {
        eyebrow: 'Information & consent',
        title: 'Study on Customer Support for Subscription-Based Productivity Software',
        intro: 'You are invited to participate in an undergraduate thesis study examining how Indonesian Generation Z consumers evaluate customer support arrangements in subscription-based productivity software.',
        facts: [
          { label: 'Researcher', value: R.name },
          { label: 'Supervisor', value: R.supervisor },
          { label: 'Program', value: R.program },
          { label: 'Estimated time', value: '~3–4 minutes' }
        ],
        points: [
          'This study has two short parts: a <b>brief app simulation</b>, followed by a <b>short questionnaire</b> on Google Forms.',
          'Participation is completely voluntary. You may stop at any time without any penalty.',
          'Your responses are anonymous. We do not collect your name, email address, student ID, or phone number.',
          'Data will be used strictly for academic thesis research and reported only in aggregate form.',
          'There are no right or wrong answers. We are interested in your honest evaluation.'
        ],
        contact: 'If you have questions about this study, please contact <b>' + R.email + '</b>.',
        agreeLabel: 'I am 18 years or older, have read the information above, and agree to participate voluntarily.',
        accept: 'Agree & continue',
        decline: 'Decline'
      },

      declined: {
        title: 'Thank you for your time',
        text: 'You chose not to participate. No data has been collected, and you may close this page.',
        back: 'I changed my mind'
      },

      screening: {
        eyebrow: 'Quick eligibility check',
        title: 'Confirm you match the study group',
        intro: 'Please answer three quick questions so we can confirm you belong to the target participant group for this study.',
        questions: [
          {
            id: 'nationality',
            label: 'Are you an Indonesian citizen (WNI)?',
            help: 'This study focuses on Indonesian consumers.'
          },
          {
            id: 'age',
            label: 'Are you currently between 18 and 29 years old?',
            help: 'Adult Generation Z cohort eligible for independent consent.'
          },
          {
            id: 'saas',
            label: 'Do you actively use or subscribe to cloud productivity, storage, or creative software?',
            help: 'For example: Canva, Notion, Google One, Microsoft 365, Adobe Creative Cloud, Grammarly, or Zoom.'
          }
        ],
        yes: 'Yes',
        no: 'No',
        continueBtn: 'Continue',
        back: 'Back'
      },

      ineligible: {
        title: 'Thank you for your interest',
        text: 'Based on your answers, you are outside the target participant group for this study (Indonesian Generation Z consumers aged 18–29 who actively use cloud productivity software). No data has been recorded, and you may close this page.',
        back: 'Review my answers'
      },

      instructions: {
        eyebrow: 'Before you begin',
        title: 'Imagine you are a SyncFlow subscriber',
        aboutTitle: 'About SyncFlow',
        about: 'SyncFlow is a subscription-based productivity app—similar to Canva, Notion, or Google One—used to store, sync, and share files with teammates. Imagine you have been subscribed to SyncFlow for several months and use it regularly for team projects.',
        aiTitle: 'About SyncFlow AI',
        ai: 'SyncFlow AI is an automated customer support assistant trained on SyncFlow’s official help documentation and troubleshooting guides. It responds 24/7 by matching your issue to settings guides and step-by-step diagnostic checklists.',
        stepsTitle: 'How the simulation works',
        steps: [
          { title: 'Read your situation', text: 'You will see a short situation taking place inside your SyncFlow workspace.' },
          { title: 'Open customer support', text: 'Click the <b>Support</b> button, then tap the pre-written message. You <b>do not need to type</b> anything.' },
          { title: 'Review the reply carefully', text: 'Pay close attention to the reply and the support interface. When the simulation ends, you will continue to the questionnaire.' }
        ],
        note: 'SyncFlow is a fictional brand created solely for this research study.',
        start: 'Start simulation'
      },

      scenarioCommon: {
        eyebrow: 'Your situation',
        hint: 'You decide to contact SyncFlow customer support.',
        openHelp: 'Open SyncFlow Support'
      },

      scenario: {
        low: {
          title: 'Sharing a folder with a client',
          narrative: 'You want to share the <b>Q3 Campaign</b> team folder with a client so they can view the files without editing them. The client also asked to invite several colleagues. You are unsure how to turn on a View-Only link and want to confirm how many guests your subscription allows.',
          listLabel: 'What you want to do',
          list: ['Turn on a View-Only sharing link', 'Check the guest viewer limit'],
          listType: 'todo'
        },
        high: {
          title: 'Team folder sync conflict',
          narrative: 'Since yesterday’s software update, your <b>Q3 Campaign</b> team folder shows conflicting file versions across your laptop, Rani’s phone, and Dimas’s tablet, and displays <b>error #409</b> (permission mismatch) that blocks editing. You already tried the standard FAQ steps, but the issue persists.',
          listLabel: 'FAQ steps already tried',
          list: ['Sign out and sign back in', 'Run manual re-sync', 'Clear application cache'],
          listType: 'failed'
        }
      },

      mockup: {
        ariaLabel: 'SyncFlow workspace preview',
        url: 'app.syncflow.io/creative-team/q3-campaign',
        workspace: 'Creative Team',
        wsBadge: 'CT',
        avatars: [['ME', 'a1'], ['RA', 'a2'], ['DI', 'a3'], ['MA', 'a4']],
        nav: ['Home', 'Shared Folders', 'My Files', 'Team Members', 'Settings'],
        help: 'Support',
        crumbsParent: 'Shared Folders',
        folder: 'Q3 Campaign',
        folderMeta: 'Shared folder · 4 members',
        search: 'Search files…',
        share: 'Share',
        cols: ['Name', 'Modified by', 'Last modified', 'Status'],
        status: { ok: 'Synced', conflict: 'Version conflict', error: 'Error #409' },
        files: [
          { name: 'Q3_Campaign_Brief.docx', kind: 'doc', by: 'You', time: 'Today, 09:12', high: 'conflict' },
          { name: 'Visual_Moodboard.fig', kind: 'design', by: 'Rani', time: 'Today, 09:40', high: 'conflict' },
          { name: 'Content_Schedule.xlsx', kind: 'sheet', by: 'Dimas', time: 'Yesterday, 17:05', high: 'error' },
          { name: 'Video_Script_v3.docx', kind: 'doc', by: 'You', time: 'Yesterday, 15:22', high: 'ok' },
          { name: 'Final_Logo.png', kind: 'image', by: 'Rani', time: '2 days ago', high: 'ok' }
        ],
        low: {
          title: 'Share “Q3 Campaign”',
          sub: 'Control who can view files in this folder',
          rows: [
            { title: 'View-Only link', sub: 'Anyone with the link can view files but cannot edit them', control: 'toggle' },
            { title: 'External guests', sub: 'No external guests invited yet', control: 'pill', pill: '0 guests' }
          ]
        },
        high: {
          title: 'Sync conflict across 3 devices',
          sub: 'Error #409 · Permission mismatch after update v4.2',
          devices: [
            { icon: 'laptop', name: 'Your Laptop', meta: 'Version today, 09:12', status: 'conflict' },
            { icon: 'phone', name: 'Rani’s Phone', meta: 'Version today, 09:40', status: 'conflict' },
            { icon: 'tablet', name: 'Dimas’s Tablet', meta: 'Last synced yesterday', status: 'error' }
          ],
          triedLabel: 'FAQ steps already tried',
          failed: 'Did not resolve'
        }
      },

      chat: {
        ariaLabel: 'SyncFlow Support',
        name: 'SyncFlow AI',
        sub: 'Automated support assistant',
        today: 'Today',
        greeting: 'Hi! I’m SyncFlow AI, SyncFlow’s automated support assistant. Let me know what you need help with.',
        tapLabel: 'Tap the message below to send',
        composer: 'Typing is disabled in this simulation',
        close: 'Close support',
        waitForAiNote: 'Tap the message below first so SyncFlow AI can review your issue — you can switch to a human specialist right after its reply.',
        typingWaitNote: 'SyncFlow AI is reviewing your issue — you can switch to a human specialist as soon as its reply appears.',
        issue: {
          low: 'How do I enable a View-Only sharing link for my project folder, and how many guests does my subscription allow?',
          high: 'My shared team folder shows conflicting file versions across three devices, permission error #409 after updating, and FAQ steps failed.'
        },
        planIntro: 'Got it. To handle your request, I will:',
        plan: {
          low: [
            'Walk you through the standard step-by-step instructions to turn on a View-Only link for your folder.',
            'Show you the official guest limit rule that applies to your current subscription.'
          ],
          high: [
            'Walk you through standard automated troubleshooting questions to check each device affected by the sync issue.',
            'Match your permission error code against our official guides for known sync conflicts.'
          ]
        },
        closing: {
          aiOnly: 'Your entire request will be handled directly by me inside this automated chat. Ready to continue?',
          aiFirst: 'If needed, you can switch to a human specialist anytime during this chat. Ready to continue?'
        },
        endTitle: 'The simulation ends here',
        endText: 'You do not need to reply. The simulation part is complete, but the study continues to the questionnaire.',
        next: 'Continue to final step'
      },

      // Independent variable: support arrangement banner (13 words vs 13 words).
      support: {
        aiOnly: {
          title: 'Automated AI support',
          text: 'SyncFlow support is handled entirely by AI. Live human agents are not available.',
          tag: 'AI only'
        },
        aiFirst: {
          title: 'AI + human specialist',
          text: 'Start with AI. You can switch to a human specialist at any time.',
          button: 'Contact specialist'
        }
      },

      escalation: {
        title: 'The simulation stops here',
        text: 'In the actual service, you would now be connected to a live SyncFlow human specialist. For the purpose of this study, the simulation ends at this point.',
        callout: '<b>The study is not over yet.</b> You will now be directed to the questionnaire as the final step.',
        next: 'Continue to final step',
        back: 'Return to chat'
      },

      handoff: {
        eyebrow: 'Final step',
        title: 'Simulation complete',
        alertTitle: 'The study is not finished yet.',
        alertText: 'There is one final step: a short questionnaire on Google Forms (~2–3 minutes).',
        bullets: [
          'Please answer based on the <b>SyncFlow customer support system</b> and <b>situation</b> you just experienced.',
          'The questionnaire will open on this page. Make sure to click <b>Submit</b> at the end of the form.',
          'Your participation is only recorded once the questionnaire is submitted.'
        ],
        button: 'Open questionnaire',
        foot: 'Thank you for participating so far.',
        missingForm: 'The Google Form link for this scenario is not configured yet. Researcher: paste the form URL in config.js.'
      }
    },

    id: {
      pageTitle: 'Studi Layanan Bantuan Aplikasi · SyncFlow',
      common: {
        studyTag: 'Studi Penelitian Skripsi · APU',
        stepLabel: function (n, total) { return 'Langkah ' + n + ' dari ' + total; },
        brand: 'SyncFlow',
        yes: 'Ya',
        no: 'Tidak',
        previewTitle: 'Pratinjau',
        previewCell: 'Sel ',
        cells: {
          1: 'AI-Only × Rendah',
          2: 'AI-First × Rendah',
          3: 'AI-Only × Tinggi',
          4: 'AI-First × Tinggi'
        }
      },

      consent: {
        eyebrow: 'Informasi & persetujuan',
        title: 'Penelitian tentang Layanan Bantuan Pelanggan pada Aplikasi Produktivitas Berlangganan',
        intro: 'Anda diundang untuk berpartisipasi dalam penelitian skripsi sarjana mengenai cara konsumen Generasi Z di Indonesia menilai layanan bantuan pelanggan pada aplikasi produktivitas berlangganan.',
        facts: [
          { label: 'Peneliti', value: R.name },
          { label: 'Pembimbing', value: R.supervisor },
          { label: 'Program studi', value: R.program },
          { label: 'Perkiraan durasi', value: '± 3–4 menit' }
        ],
        points: [
          'Penelitian terdiri dari dua bagian: <b>simulasi singkat aplikasi</b>, lalu <b>kuesioner singkat</b> di Google Form.',
          'Partisipasi bersifat sukarela. Anda dapat berhenti kapan saja tanpa konsekuensi apa pun.',
          'Penelitian ini anonim. Kami tidak meminta nama, email, NIM, atau nomor telepon Anda.',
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

      screening: {
        eyebrow: 'Pemeriksaan kriteria singkat',
        title: 'Pastikan Anda sesuai dengan kriteria responden',
        intro: 'Mohon jawab tiga pertanyaan singkat berikut untuk memastikan Anda termasuk kelompok partisipan yang dituju dalam penelitian ini.',
        questions: [
          {
            id: 'nationality',
            label: 'Apakah Anda Warga Negara Indonesia (WNI)?',
            help: 'Penelitian ini berfokus pada konsumen di Indonesia.'
          },
          {
            id: 'age',
            label: 'Apakah Anda saat ini berusia antara 18 hingga 29 tahun?',
            help: 'Kelompok usia dewasa Generasi Z yang dapat memberikan persetujuan mandiri.'
          },
          {
            id: 'saas',
            label: 'Apakah Anda aktif menggunakan atau berlangganan aplikasi produktivitas, penyimpanan cloud, atau desain?',
            help: 'Misalnya: Canva, Notion, Google One, Microsoft 365, Adobe Creative Cloud, Grammarly, atau Zoom.'
          }
        ],
        yes: 'Ya',
        no: 'Tidak',
        continueBtn: 'Lanjutkan',
        back: 'Kembali'
      },

      ineligible: {
        title: 'Terima kasih atas ketertarikan Anda',
        text: 'Berdasarkan jawaban Anda, penelitian ini berfokus khusus pada konsumen Generasi Z Indonesia (usia 18–29 tahun) yang aktif menggunakan aplikasi produktivitas berbasis cloud. Tidak ada data yang disimpan, dan Anda dapat menutup halaman ini.',
        back: 'Periksa kembali jawaban saya'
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
        ariaLabel: 'Tampilan aplikasi SyncFlow',
        url: 'app.syncflow.id/tim-kreatif/kampanye-q3',
        workspace: 'Tim Kreatif',
        wsBadge: 'TK',
        avatars: [['AN', 'a1'], ['RA', 'a2'], ['DI', 'a3'], ['MA', 'a4']],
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
        ariaLabel: 'Bantuan SyncFlow',
        name: 'SyncFlow AI',
        sub: 'Asisten bantuan otomatis',
        today: 'Hari ini',
        greeting: 'Halo! Saya SyncFlow AI, asisten bantuan otomatis SyncFlow. Ceritakan kendala Anda, saya siap membantu.',
        tapLabel: 'Ketuk pertanyaan di bawah untuk mengirim',
        composer: 'Mengetik dinonaktifkan dalam simulasi ini',
        close: 'Tutup bantuan',
        waitForAiNote: 'Ketuk pertanyaan di bawah terlebih dahulu agar SyncFlow AI meninjau kendala Anda — Anda dapat beralih ke spesialis manusia tepat setelah balasannya muncul.',
        typingWaitNote: 'SyncFlow AI sedang meninjau kendala Anda — Anda dapat beralih ke spesialis manusia segera setelah balasannya muncul.',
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
        alertText: 'Masih ada satu langkah terakhir: kuesioner singkat di Google Form (± 2–3 menit).',
        bullets: [
          'Jawablah berdasarkan <b>sistem bantuan pelanggan SyncFlow</b> dan <b>situasi</b> yang baru saja Anda lihat.',
          'Kuesioner akan terbuka di halaman ini. Pastikan Anda menekan tombol <b>Kirim</b> di akhir kuesioner.',
          'Jawaban Anda baru tercatat setelah kuesioner dikirim.'
        ],
        button: 'Buka kuesioner',
        foot: 'Terima kasih telah berpartisipasi sejauh ini.',
        missingForm: 'Tautan kuesioner untuk skenario ini belum diatur. Peneliti: isi URL Google Form di config.js.'
      }
    }
  };
})();
