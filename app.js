(() => {
  const NOTEBOOK_DATA = [
    {
      leftKicker: "NOTULENSI 01 • KETERAMPILAN & PENGUASAAN ALAT",
      leftTitle: "Keterampilan & Penguasaan Alat",
      leftIntro: "Rangkuman kompetensi teknis dan non-teknis yang dipelajari serta diterapkan secara langsung selama 16 minggu di PT Kumtura Digital Solutions.",
      leftCards: [
        {
          title: "Arsitektur Frontend & Modular UI",
          desc: "Membangun fondasi 23 rute aplikasi, proteksi rute berbasis peran (Admin, Partner, Desainer), serta dasbor dan landing page InviteU secara responsif.",
          chips: ["Next.js", "Craft.js", "Modular UI"]
        },
        {
          title: "Integrasi Pembayaran & Manajemen Kode",
          desc: "Mengimplementasikan alur pembayaran digital dengan Midtrans, manajemen status invoice, serta kolaborasi cabang GitHub (merge ke develop).",
          chips: ["Midtrans", "Git & GitHub", "Frontend-Backend Sync"]
        }
      ],
      rightKicker: "LANJUTAN • KETERAMPILAN & PENGUASAAN ALAT",
      rightCards: [
        {
          title: "Perancangan Sistem & Benchmarking",
          desc: "Menyusun ulasan komparatif UI/UX dari 12 kompetitor, use case, serta flowchart alur bisnis SaaS sebelum tahap implementasi kode.",
          chips: ["Use Case & Flowchart", "Benchmarking UI/UX", "Wireframe"]
        },
        {
          title: "QA Testing, SEO & Pemasaran Digital",
          desc: "Melakukan pengujian berbasis peran pada Medispro dan Sensehypno, memahami standar SEO/Google Ads, serta membuat konten Instagram dan Threads.",
          chips: ["Role-Based QA", "SEO & Google Ads", "Instagram & Threads"]
        }
      ],
      reflection: "Menyusun flowchart dan arsitektur modular sebelum menulis kode terbukti mempercepat pengembangan antarmuka serta menjaga konsistensi antar-peran."
    },
    {
      leftKicker: "NOTULENSI 02 • KONTRIBUSI & CAPAIAN",
      leftTitle: "Kontribusi & Capaian Utama",
      leftIntro: "Hasil nyata yang berhasil diselesaikan bersama tim dan diserahkan selama masa magang 24 Agustus – 16 Desember 2026.",
      leftCards: [
        {
          title: "Platform InviteU (Admin, Partner & Landing Page)",
          desc: "Menyelesaikan halaman autentikasi, dasbor admin dan partner, user management, widget & add-on management, reports, notifikasi, hingga landing page.",
          chips: ["23 Rute Frontend", "Multi-Role", "Landing Page"]
        },
        {
          title: "Jaminan Kualitas & Aset Produk Klien",
          desc: "Mengumpulkan aset armada motor Eleven Rent, merumuskan revisi UI/UX CangguScooter, serta mendokumentasikan temuan bug Medispro dan Sensehypno.",
          chips: ["Medispro QA", "Eleven Rent", "Dokumentasi Bug"]
        }
      ],
      rightKicker: "LANJUTAN • KONTRIBUSI & CAPAIAN",
      rightCards: [
        {
          title: "Konten Kreatif & Outreach Mitra",
          desc: "Menyelesaikan kover dan carousel Instagram Kumtura, kampanye Threads Medispro & Eleven Rent, serta outreach prospek fastboat dan 6 pemilik rental.",
          chips: ["Outreach WhatsApp", "Threads", "RankKumtura"]
        },
        {
          title: "Monitoring & Evaluasi (Monev 1 & 2)",
          desc: "Melaksanakan dua sesi Monev bersama dosen pembimbing dengan lancar, termasuk menindaklanjuti pivot topik dan analisis desain tahap akhir.",
          chips: ["Monev 1", "Monev 2", "Evaluasi Desain"]
        }
      ],
      reflection: "Disiplin menggabungkan perubahan ke branch develop secara bertahap membantu integrasi frontend-backend di pekan penutup berjalan lebih stabil."
    },
    {
      leftKicker: "NOTULENSI 03 • KENDALA & SOLUSI",
      leftTitle: "Kendala & Solusi Lapangan",
      leftIntro: "Tantangan yang dihadapi selama magang beserta langkah penyelesaian yang diterapkan bersama mentor dan tim.",
      leftCards: [
        {
          title: "Perubahan Topik Proyek Akhir (Pivot)",
          desc: "Penyesuaian topik dari sistem pemesanan menjadi sistem undangan digital InviteU setelah Monev 1 mengharuskan tim merancang ulang dari awal.",
          chips: ["Adaptif", "Benchmarking Cepat", "Role-First UI"]
        },
        {
          title: "Temuan Bug Validasi & Alur Sistem",
          desc: "Ditemukan input tidak tervalidasi pada Medispro serta error konfirmasi pesanan pada Sensehypno saat pengujian peran klien.",
          chips: ["Screenshot Bukti", "Google Docs QA", "Koordinasi Dev"]
        }
      ],
      rightKicker: "LANJUTAN • KENDALA & SOLUSI",
      rightCards: [
        {
          title: "Keterbatasan Data Prospek & Konten",
          desc: "Kesulitan mendapatkan kontak langsung pemilik fastboat dan minimnya latar belakang pemasaran diatasi dengan alternatif kontak staf dan bantuan AI.",
          chips: ["Riset Prospek", "Claude & Gemini", "Bimbingan Mentor"]
        },
        {
          title: "Paralelisme Integrasi & Landing Page",
          desc: "Menjelang akhir magang, sinkronisasi backend partner berjalan bersamaan dengan pembuatan landing page sehingga diatur melalui prioritas bertahap.",
          chips: ["Manajemen Waktu", "Prioritas Modul", "Review Berkala"]
        }
      ],
      reflection: "Komunikasi aktif dengan mentor dan tim setiap menemukan hambatan membuat proses adaptasi berjalan cepat tanpa menumpuk di akhir."
    },
    {
      leftKicker: "NOTULENSI 04 • PENUTUP & SARAN",
      leftTitle: "Penutup & Saran Pengembangan",
      leftIntro: "Kesimpulan akhir pelaksanaan magang selama empat bulan serta rekomendasi bagi pengembangan proyek dan peserta magang berikutnya.",
      leftCards: [
        {
          title: "Kesimpulan Pelaksanaan Magang",
          desc: "Seluruh rangkaian 16 minggu magang di PT Kumtura Digital Solutions memberi pengalaman langsung alur kerja software house dari riset hingga integrasi produksi.",
          chips: ["16 Minggu", "Software House", "Kolaborasi Tim"]
        },
        {
          title: "Saran untuk Pengembangan InviteU",
          desc: "Melanjutkan pengujian end-to-end transaksi Midtrans dan optimasi performa halaman editor template agar siap digunakan oleh mitra secara luas.",
          chips: ["E2E Testing", "Performa Editor", "Siap Rilis"]
        }
      ],
      rightKicker: "LANJUTAN • PENUTUP & SARAN",
      rightCards: [
        {
          title: "Saran bagi Mahasiswa Magang Berikutnya",
          desc: "Memahami alur Git branch sejak hari pertama, rajin mencatat laporan harian, dan tidak ragu berdiskusi dengan mentor saat menemui kendala teknis.",
          chips: ["Git Workflow", "Laporan Harian", "Proaktif"]
        },
        {
          title: "Apresiasi & Terima Kasih",
          desc: "Terima kasih kepada pembimbing lapangan, tim PT Kumtura Digital Solutions, dosen pembimbing Undiksha, serta rekan satu tim atas bimbingan selama magang.",
          chips: ["PT Kumtura", "Undiksha", "Tim Proyek"]
        }
      ],
      reflection: "Pengalaman membangun InviteU bersama tim lintas peran menjadi bekal berharga untuk berkarier sebagai Frontend Developer di industri teknologi."
    }
  ];

  const PROJECTS_DATA = {
    inviteu: {
      id: "inviteu",
      category: "PROYEK AKHIR",
      period: "SEPTEMBER – DESEMBER 2026",
      title: "InviteU: Platform Undangan Digital B2B SaaS",
      summary:
        "Platform undangan digital berarsitektur SaaS untuk mitra (partner), desainer, dan administrator. Dibangun dengan Next.js dan Craft.js, mencakup 23 rute aplikasi, proteksi peran, pembayaran Midtrans, serta landing page utama.",
      role: "Frontend Developer & Perancang Sistem",
      tags: ["Next.js & Craft.js", "23 Rute & Role Guard", "Midtrans Payment", "Multi-Role Dashboard"],
      cover: {
        image: "images/judul tampilan sistem.jpeg",
        label: "FIG P1.1",
        caption: "Tampilan utama sistem dan antarmuka platform undangan digital InviteU."
      },
      gallery: [
        {
          image: "images/tampilan sistem 2.jpeg",
          label: "FIG P1.2",
          caption: "Detail tampilan modul pengelolaan dan alur dasbor pada sistem InviteU."
        }
      ],
      body: [
        "InviteU merupakan proyek akhir utama selama melaksanakan magang di PT Kumtura Digital Solutions. Sistem ini dirancang menggunakan arsitektur SaaS untuk melayani tiga peran utama, yaitu Administrator, Partner (mitra vendor atau fotografer), dan Desainer template undangan.",
        "Pada sisi frontend, saya membangun fondasi 23 rute aplikasi beserta proteksi rute berbasis peran, halaman autentikasi login/register, dasbor admin (user management, package management, widget management, add-on management, template management, invitation monitoring, reports, dan notifikasi), serta modul partner (my invitation, pemilihan paket kuota, status batal invoice, integrasi payment gateway Midtrans, dan sinkronisasi frontend-backend hingga landing page)."
      ],
      highlights: [
        "Fondasi frontend 23 rute dengan proteksi hak akses multi-peran bebas galat kompilasi.",
        "Implementasi penuh panel admin dan modul partner beserta alur transaksi Midtrans.",
        "Penggabungan (merge) kode modul partner ke branch develop GitHub dan pembangunan landing page InviteU."
      ]
    },
    design: {
      id: "design",
      category: "DESIGN & UI/UX",
      period: "AGUSTUS – NOVEMBER 2026",
      title: "Desain UI/UX & Konten Visual Kumtura",
      summary:
        "Rangkaian karya desain selama magang, mulai dari perancangan wireframe dan audit UI/UX kompetitor, desain kover serta carousel Instagram Kumtura, konten portofolio tiga situs web, hingga perancangan antarmuka panel admin.",
      role: "UI/UX & Social Media Designer",
      tags: ["Instagram Carousel", "Wireframe & UI/UX", "Portofolio 3 Web", "Widget Management UI"],
      cover: {
        image: "images/design judul.png",
        label: "FIG P2.1",
        caption: "Kumpulan karya desain visual dan antarmuka yang dikerjakan selama masa magang."
      },
      gallery: [
        {
          image: "images/design 1.png",
          label: "FIG P2.2",
          caption: "Eksplorasi desain konten visual dan tata letak carousel media sosial."
        },
        {
          image: "images/design 2.png",
          label: "FIG P2.3",
          caption: "Desain antarmuka dan materi portofolio web untuk kebutuhan presentasi klien."
        },
        {
          image: "images/design 3.png",
          label: "FIG P2.4",
          caption: "Detail rancangan visual lanjutan serta penyelarasan komponen desain."
        }
      ],
      body: [
        "Selain pengembangan kode frontend, saya turut menangani berbagai kebutuhan desain UI/UX dan konten visual perusahaan. Pada tahap awal, saya menyusun wireframe UI/UX, melakukan benchmarking 12 kompetitor sistem pemesanan serta 5 kompetitor sistem undangan, dan merumuskan catatan revisi UI/UX untuk Eleven Rent, CangguScooter, Medispro, serta website klien.",
        "Di bidang desain konten media sosial, saya merancang kover unggahan Instagram Kumtura untuk audiens mancanegara dengan komposisi warna kuning-hitam, tiga tema carousel (nilai tambah SEO web, pameran portofolio fitur, dan edukasi AI), materi portofolio tiga website pilihan (kover, video salindia, dan mokap), hingga perancangan desain menu widget management dan analisis desain menyeluruh panel admin InviteU."
      ],
      highlights: [
        "Dokumen ulasan komparatif UI/UX 12 kompetitor serta revisi UI/UX produk klien dan Medispro.",
        "Kover dan tiga tema carousel Instagram Kumtura serta portofolio tiga situs web terunggah ke RankKumtura.",
        "Perancangan antarmuka menu widget management dan penyelarasan visual lintas menu admin InviteU."
      ]
    },
    marketing: {
      id: "marketing",
      category: "MARKETING",
      period: "SEPTEMBER – OKTOBER 2026",
      title: "Pemasaran Digital, SEO & Outreach Mitra",
      summary:
        "Aktivitas pemasaran digital mencakup penerapan standar SEO dan analitik Google Ads, penyusunan copywriting brosur ber-barcode, kampanye konten Threads, serta riset dan outreach langsung kepada calon mitra fastboat dan rental kendaraan.",
      role: "Digital Marketing & Outreach",
      tags: ["SEO & Google Ads", "Threads Campaign", "Copywriting Brosur", "Outreach WhatsApp"],
      cover: {
        image: "images/judul marketing.jpeg",
        label: "FIG P3.1",
        caption: "Dokumentasi aktivitas pemasaran digital, penyusunan strategi konten, dan outreach calon mitra."
      },
      gallery: [],
      body: [
        "Pada bidang pemasaran digital, saya mengikuti pembekalan standar SEO (rank tracking kata kunci, struktur heading H1–H3, format JSON layanan dan FAQ, serta aturan artikel blog) dan membaca studi kasus performa website serta konversi booking melalui Google Ads. Saya juga menyusun copywriting brosur cetak Eleven Rent dengan integrasi kode batang penjadwalan demo serta rencana konten brosur dan carousel fisioterapi Medispro.",
        "Untuk akuisisi mitra secara organik, saya mendata profil perusahaan fastboat di wilayah Sanur, Serangan, Padangbai, Gili, dan Lombok, merumuskan strategi promosi Threads memakai skenario POV tenaga kesehatan per poli untuk Medispro, mengunggah konten brand awareness serta ajakan kemitraan Eleven Rent di Threads (yang menghasilkan interaksi komentar), serta melakukan outreach dan follow-up kepada enam pemilik rental kendaraan melalui WhatsApp."
      ],
      highlights: [
        "Data profil perusahaan fastboat dan draf copywriting brosur cetak ber-barcode selesai disusun.",
        "Kampanye organik Threads untuk Medispro dan Eleven Rent terbangun dan menarik interaksi calon mitra.",
        "Penawaran kerja sama dan tindak lanjut (follow-up) tersampaikan kepada empat calon klien fastboat dan enam pemilik rental."
      ]
    }
  };

  const state = {
    filter: "all",
    search: "",
    spotlightIndex: 0,
    activeWeekId: null,
    activeProjectId: null,
    notebookTab: 0
  };

  // Views & nav
  const homeView = document.getElementById("homeView");
  const detailView = document.getElementById("detailView");
  const projectDetailView = document.getElementById("projectDetailView");
  const backFromProjectBtn = document.getElementById("backFromProjectBtn");
  const projectBadges = document.getElementById("projectBadges");
  const projectTitle = document.getElementById("projectTitle");
  const projectSummary = document.getElementById("projectSummary");
  const projectRole = document.getElementById("projectRole");
  const projectTags = document.getElementById("projectTags");
  const projectHeroDoc = document.getElementById("projectHeroDoc");
  const projectExtraGalleryWrap = document.getElementById("projectExtraGalleryWrap");
  const projectExtraGallery = document.getElementById("projectExtraGallery");
  const projectBody = document.getElementById("projectBody");
  const projectHighlights = document.getElementById("projectHighlights");
  const brandHomeLink = document.getElementById("brandHomeLink");
  const navProfileLink = document.getElementById("navProfileLink");
  const navArchiveLink = document.getElementById("navArchiveLink");
  const navProjectLink = document.getElementById("navProjectLink");
  const navNotesLink = document.getElementById("navNotesLink");
  const startReadBtn = document.getElementById("startReadBtn");
  const openFirstWeekBtn = document.getElementById("openFirstWeekBtn");
  const themeToggle = document.getElementById("themeToggle");

  // Archive & Spotlight elements
  const searchInput = document.getElementById("searchInput");
  const filterPills = document.querySelectorAll(".filter-pill");
  const resultMeta = document.getElementById("resultMeta");
  const catalogCount = document.getElementById("catalogCount");
  const journalContainer = document.getElementById("journalContainer");
  const emptyState = document.getElementById("emptyState");
  const resetFilterBtn = document.getElementById("resetFilterBtn");

  const spotlightWrapper = document.getElementById("spotlightWrapper");
  const spotlightMeta = document.getElementById("spotlightMeta");
  const spotlightCard = document.getElementById("spotlightCard");
  const spotlightImg = document.getElementById("spotlightImg");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightSummary = document.getElementById("spotlightSummary");
  const spotlightTags = document.getElementById("spotlightTags");
  const spotlightWeekNum = document.getElementById("spotlightWeekNum");
  const spotlightPills = document.getElementById("spotlightPills");
  const spotlightPrevBtn = document.getElementById("spotlightPrevBtn");
  const spotlightNextBtn = document.getElementById("spotlightNextBtn");

  // Notebook elements
  const nbTabs = document.querySelectorAll(".nb-tab");
  const nbLeftKicker = document.getElementById("nbLeftKicker");
  const nbLeftTitle = document.getElementById("nbLeftTitle");
  const nbLeftIntro = document.getElementById("nbLeftIntro");
  const nbLeftCards = document.getElementById("nbLeftCards");
  const nbRightKicker = document.getElementById("nbRightKicker");
  const nbRightCards = document.getElementById("nbRightCards");
  const nbReflection = document.getElementById("nbReflection");
  const nbNextPageBtn = document.getElementById("nbNextPageBtn");

  // Full-page detail elements
  const backToHomeBtn = document.getElementById("backToHomeBtn");
  const centerArchiveBtn = document.getElementById("centerArchiveBtn");
  const detailBadges = document.getElementById("detailBadges");
  const detailTitle = document.getElementById("detailTitle");
  const detailSummary = document.getElementById("detailSummary");
  const detailAuthor = document.getElementById("detailAuthor");
  const detailFocus = document.getElementById("detailFocus");
  const detailHeroDoc = document.getElementById("detailHeroDoc");
  const detailSecondaryDoc = document.getElementById("detailSecondaryDoc");
  const detailActivities = document.getElementById("detailActivities");
  const detailTools = document.getElementById("detailTools");
  const detailResults = document.getElementById("detailResults");
  const detailNotes = document.getElementById("detailNotes");
  const prevWeekBtn = document.getElementById("prevWeekBtn");
  const nextWeekBtn = document.getElementById("nextWeekBtn");
  const prevWeekLabel = document.getElementById("prevWeekLabel");
  const nextWeekLabel = document.getElementById("nextWeekLabel");

  // Lightbox elements
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function encodePath(filePath) {
    return encodeURI(filePath);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function formatToolItem(item) {
    const idx = item.indexOf(":");
    if (idx === -1) return escapeHtml(item);
    const label = escapeHtml(item.slice(0, idx));
    const desc = escapeHtml(item.slice(idx + 1));
    return `<strong>${label}:</strong>${desc}`;
  }

  function getFilteredWeeks() {
    const q = state.search.trim().toLowerCase();
    return LOGBOOK_WEEKS.filter((week) => {
      const matchesFilter =
        state.filter === "all" ||
        (state.filter === "milestone" && Boolean(week.milestone)) ||
        String(week.monthNumber) === state.filter;

      if (!matchesFilter) return false;
      if (!q) return true;

      const haystack = [
        week.weekLabel,
        week.monthLabel,
        week.dateRange,
        week.title,
        week.summary,
        week.focus.join(" "),
        week.activities.join(" "),
        week.tools.join(" "),
        week.results.join(" "),
        week.notes
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderSpotlight(items) {
    if (items.length === 0) {
      spotlightWrapper.classList.add("hidden");
      return;
    }

    spotlightWrapper.classList.remove("hidden");
    if (state.spotlightIndex >= items.length) state.spotlightIndex = 0;
    if (state.spotlightIndex < 0) state.spotlightIndex = items.length - 1;

    const week = items[state.spotlightIndex];
    const cover = week.docs[0];

    spotlightMeta.textContent = `${week.weekLabel} • ${week.dateRange}`;
    spotlightImg.src = encodePath(cover.image);
    spotlightImg.alt = week.title;
    spotlightTitle.textContent = week.title;
    spotlightSummary.textContent = week.summary;
    spotlightTags.innerHTML = week.focus
      .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
      .join("");
    spotlightWeekNum.textContent = `${week.monthLabel} • MINGGU ${week.id}`;
    spotlightCard.dataset.weekId = week.id;

    spotlightPills.innerHTML = items
      .map((w, idx) => {
        const active = idx === state.spotlightIndex ? " active" : "";
        return `<button type="button" class="sp-pill${active}" data-sp-index="${idx}">Minggu ${w.id}</button>`;
      })
      .join("");
  }

  function renderEntries() {
    const items = getFilteredWeeks();
    resultMeta.textContent = `MENAMPILKAN ${items.length} DARI ${LOGBOOK_WEEKS.length} MINGGU`;
    catalogCount.textContent = `${items.length} MINGGU`;

    renderSpotlight(items);

    if (items.length === 0) {
      journalContainer.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    journalContainer.innerHTML = items
      .map((week) => {
        const cover = week.docs[0];
        return `
          <article class="week-card" data-week-id="${week.id}" tabindex="0" role="button" aria-label="Buka ${escapeHtml(week.weekLabel)}: ${escapeHtml(week.title)}">
            <div class="card-thumb-wrap">
              <img src="${encodePath(cover.image)}" alt="${escapeHtml(week.title)}" class="card-thumb" loading="lazy" />
            </div>
            <div class="card-body">
              <div class="card-meta-line">${escapeHtml(week.weekLabel)} • ${escapeHtml(week.dateRange)}</div>
              <h4 class="card-title">${escapeHtml(week.title)}</h4>
              <p class="card-summary">${escapeHtml(week.summary)}</p>
              <div class="card-footer-cta">
                <span>${escapeHtml(week.focus[0] || "LOGBOOK")}</span>
                <span class="read-cta">BACA ARSIP →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderNotebook() {
    const data = NOTEBOOK_DATA[state.notebookTab];
    nbTabs.forEach((tab, idx) => {
      tab.classList.toggle("active", idx === state.notebookTab);
    });

    nbLeftKicker.textContent = data.leftKicker;
    nbLeftTitle.textContent = data.leftTitle;
    nbLeftIntro.textContent = data.leftIntro;
    nbLeftCards.innerHTML = data.leftCards
      .map(
        (c) => `
      <div class="nb-item-card">
        <h4>${escapeHtml(c.title)}</h4>
        <p>${escapeHtml(c.desc)}</p>
        <div class="nb-item-chips">${c.chips.map((ch) => `<span class="tag-chip">${escapeHtml(ch)}</span>`).join("")}</div>
      </div>
    `
      )
      .join("");

    nbRightKicker.textContent = data.rightKicker;
    nbRightCards.innerHTML = data.rightCards
      .map(
        (c) => `
      <div class="nb-item-card">
        <h4>${escapeHtml(c.title)}</h4>
        <p>${escapeHtml(c.desc)}</p>
        <div class="nb-item-chips">${c.chips.map((ch) => `<span class="tag-chip">${escapeHtml(ch)}</span>`).join("")}</div>
      </div>
    `
      )
      .join("");

    nbReflection.textContent = data.reflection;
  }

  function renderFigureHtml(doc, figCode, dateRange, isHero) {
    return `
      <figure class="fig-figure">
        <button type="button" class="fig-img-btn ${isHero ? "hero-fig" : "secondary-fig"}" data-lightbox-src="${encodePath(doc.image)}" data-lightbox-caption="${escapeHtml(doc.label + ": " + doc.caption)}" aria-label="Perbesar ${escapeHtml(figCode)}">
          <img src="${encodePath(doc.image)}" alt="${escapeHtml(doc.label)}" />
        </button>
        <div class="fig-meta-bar">
          <span class="fig-label">${escapeHtml(figCode)}</span>
          <span>${escapeHtml(dateRange)}</span>
        </div>
        <figcaption class="fig-caption">${escapeHtml(doc.caption)}</figcaption>
      </figure>
    `;
  }

  function openWeekPage(weekId, pushHash = true) {
    const week = LOGBOOK_WEEKS.find((w) => w.id === weekId);
    if (!week) return;

    state.activeWeekId = week.id;

    detailBadges.innerHTML = `
      <span class="modal-badge">${escapeHtml(week.weekLabel)}</span>
      <span class="modal-badge neutral">${escapeHtml(week.monthLabel)} • ${escapeHtml(week.dateRange)}</span>
    `;

    detailTitle.textContent = week.title;
    detailSummary.textContent = week.summary;
    detailAuthor.textContent = `Oleh: ${week.author}`;
    detailFocus.innerHTML = week.focus
      .map((f) => `<span class="tag-chip">${escapeHtml(f)}</span>`)
      .join("");

    detailHeroDoc.innerHTML = renderFigureHtml(
      week.docs[0],
      `FIG ${week.id}.1`,
      week.dateRange,
      true
    );

    detailSecondaryDoc.innerHTML = renderFigureHtml(
      week.docs[1] || week.docs[0],
      `FIG ${week.id}.2`,
      week.dateRange,
      false
    );

    detailActivities.innerHTML = week.activities
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    detailTools.innerHTML = week.tools
      .map((t) => `<li>${formatToolItem(t)}</li>`)
      .join("");

    detailResults.innerHTML = week.results
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");

    detailNotes.textContent = week.notes;

    const prevWeek = LOGBOOK_WEEKS.find((w) => w.id === week.id - 1);
    const nextWeek = LOGBOOK_WEEKS.find((w) => w.id === week.id + 1);

    prevWeekBtn.disabled = !prevWeek;
    prevWeekLabel.textContent = prevWeek ? `${prevWeek.weekLabel}: ${prevWeek.title}` : "Awal Logbook";

    nextWeekBtn.disabled = !nextWeek;
    nextWeekLabel.textContent = nextWeek ? `${nextWeek.weekLabel}: ${nextWeek.title}` : "Akhir Logbook";

    homeView.classList.add("hidden");
    projectDetailView.classList.add("hidden");
    detailView.classList.remove("hidden");
    document.title = `${week.weekLabel}: ${week.title} — Logbook Magang Timothy`;
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHash) {
      window.location.hash = `minggu-${week.id}`;
    }
  }

  function openProjectPage(projectId, pushHash = true) {
    const proj = PROJECTS_DATA[projectId];
    if (!proj) return;

    state.activeWeekId = null;
    state.activeProjectId = proj.id;

    projectBadges.innerHTML = `
      <span class="modal-badge">${escapeHtml(proj.category)}</span>
      <span class="modal-badge neutral">${escapeHtml(proj.period)}</span>
    `;
    projectTitle.textContent = proj.title;
    projectSummary.textContent = proj.summary;
    projectRole.textContent = `Peran: ${proj.role}`;
    projectTags.innerHTML = proj.tags
      .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
      .join("");

    projectHeroDoc.innerHTML = renderFigureHtml(
      proj.cover,
      proj.cover.label,
      proj.period,
      true
    );

    if (proj.gallery && proj.gallery.length > 0) {
      projectExtraGalleryWrap.classList.remove("hidden");
      projectExtraGallery.innerHTML = proj.gallery
        .map((g) => renderFigureHtml(g, g.label, proj.period, false))
        .join("");
    } else {
      projectExtraGalleryWrap.classList.add("hidden");
      projectExtraGallery.innerHTML = "";
    }

    projectBody.innerHTML = proj.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    projectHighlights.innerHTML = proj.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    homeView.classList.add("hidden");
    detailView.classList.add("hidden");
    projectDetailView.classList.remove("hidden");
    document.title = `${proj.title} — Logbook Magang Timothy`;
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHash) {
      window.location.hash = `proyek-${proj.id}`;
    }
  }

  function showHomePage(scrollToSelector = null, clearHash = true) {
    state.activeWeekId = null;
    state.activeProjectId = null;
    detailView.classList.add("hidden");
    projectDetailView.classList.add("hidden");
    homeView.classList.remove("hidden");
    document.title = "Logbook Magang — Timothy Sitanggang | PT Kumtura Digital Solutions";

    if (
      clearHash &&
      (window.location.hash.startsWith("#minggu-") ||
        window.location.hash.startsWith("#proyek-"))
    ) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }

    if (scrollToSelector) {
      const target = document.querySelector(scrollToSelector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  // Event listeners
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.filter = pill.dataset.filter;
      state.spotlightIndex = 0;
      renderEntries();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.spotlightIndex = 0;
    renderEntries();
  });

  resetFilterBtn.addEventListener("click", () => {
    state.filter = "all";
    state.search = "";
    state.spotlightIndex = 0;
    searchInput.value = "";
    filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === "all"));
    renderEntries();
  });

  spotlightPrevBtn.addEventListener("click", () => {
    const items = getFilteredWeeks();
    state.spotlightIndex = (state.spotlightIndex - 1 + items.length) % items.length;
    renderSpotlight(items);
  });

  spotlightNextBtn.addEventListener("click", () => {
    const items = getFilteredWeeks();
    state.spotlightIndex = (state.spotlightIndex + 1) % items.length;
    renderSpotlight(items);
  });

  spotlightPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sp-index]");
    if (btn) {
      state.spotlightIndex = Number(btn.dataset.spIndex);
      renderSpotlight(getFilteredWeeks());
    }
  });

  spotlightCard.addEventListener("click", () => {
    if (spotlightCard.dataset.weekId) {
      openWeekPage(Number(spotlightCard.dataset.weekId));
    }
  });

  journalContainer.addEventListener("click", (e) => {
    const card = e.target.closest("[data-week-id]");
    if (card) {
      openWeekPage(Number(card.dataset.weekId));
    }
  });

  journalContainer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-week-id]");
      if (card) {
        e.preventDefault();
        openWeekPage(Number(card.dataset.weekId));
      }
    }
  });

  document.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectPage(btn.dataset.projectId);
    });
  });

  backFromProjectBtn.addEventListener("click", () => showHomePage("#proyek"));

  projectDetailView.addEventListener("click", (e) => {
    const imgBtn = e.target.closest("[data-lightbox-src]");
    if (imgBtn) {
      openLightbox(imgBtn.dataset.lightboxSrc, imgBtn.dataset.lightboxCaption);
    }
  });

  nbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.notebookTab = Number(tab.dataset.nbTab);
      renderNotebook();
    });
  });

  nbNextPageBtn.addEventListener("click", () => {
    state.notebookTab = (state.notebookTab + 1) % NOTEBOOK_DATA.length;
    renderNotebook();
  });

  startReadBtn.addEventListener("click", () => openWeekPage(1));
  openFirstWeekBtn.addEventListener("click", () => openWeekPage(1));
  backToHomeBtn.addEventListener("click", () => showHomePage("#arsip"));
  centerArchiveBtn.addEventListener("click", () => showHomePage("#arsip"));

  brandHomeLink.addEventListener("click", (e) => {
    if (state.activeWeekId !== null || state.activeProjectId !== null) {
      e.preventDefault();
      showHomePage();
    }
  });

  [
    [navProfileLink, "#profil"],
    [navArchiveLink, "#arsip"],
    [navProjectLink, "#proyek"],
    [navNotesLink, "#notulensi"]
  ].forEach(([el, target]) => {
    el.addEventListener("click", (e) => {
      if (state.activeWeekId !== null || state.activeProjectId !== null) {
        e.preventDefault();
        showHomePage(target);
      }
    });
  });

  detailView.addEventListener("click", (e) => {
    const imgBtn = e.target.closest("[data-lightbox-src]");
    if (imgBtn) {
      openLightbox(imgBtn.dataset.lightboxSrc, imgBtn.dataset.lightboxCaption);
      return;
    }
    const jumpBtn = e.target.closest("[data-jump-week]");
    if (jumpBtn) {
      openWeekPage(Number(jumpBtn.dataset.jumpWeek));
    }
  });

  prevWeekBtn.addEventListener("click", () => {
    if (state.activeWeekId && state.activeWeekId > 1) {
      openWeekPage(state.activeWeekId - 1);
    }
  });

  nextWeekBtn.addEventListener("click", () => {
    if (state.activeWeekId && state.activeWeekId < LOGBOOK_WEEKS.length) {
      openWeekPage(state.activeWeekId + 1);
    }
  });

  closeLightboxBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("hidden")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (state.activeWeekId !== null) {
      if (e.key === "ArrowLeft" && state.activeWeekId > 1) {
        openWeekPage(state.activeWeekId - 1);
      }
      if (e.key === "ArrowRight" && state.activeWeekId < LOGBOOK_WEEKS.length) {
        openWeekPage(state.activeWeekId + 1);
      }
    }
  });

  function syncFromHash() {
    const weekMatch = window.location.hash.match(/^#minggu-(\d+)$/);
    if (weekMatch) {
      const weekId = Number(weekMatch[1]);
      if (weekId >= 1 && weekId <= LOGBOOK_WEEKS.length) {
        openWeekPage(weekId, false);
        return;
      }
    }
    const projMatch = window.location.hash.match(/^#proyek-(inviteu|design|marketing)$/);
    if (projMatch) {
      openProjectPage(projMatch[1], false);
      return;
    }
    if (state.activeWeekId !== null || state.activeProjectId !== null) {
      showHomePage(null, false);
    }
  }

  window.addEventListener("hashchange", syncFromHash);

  const savedTheme = localStorage.getItem("timothy-logbook-theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("timothy-logbook-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("timothy-logbook-theme", "dark");
    }
  });

  const I18N = {
    id: {
      brandTitle: "Logbook Magang",
      navProfile: "Profil",
      navArchive: "Arsip Mingguan",
      navProjects: "Karya & Proyek",
      navNotes: "Notulensi Akhir",
      startReading: "Mulai Baca",
      helloDisplay: "HALO",
      helloSub: "Saya Timothy Sitanggang.",
      helloBody1:
        "Mahasiswa Undiksha yang menjalani magang 16 minggu sebagai Frontend Developer di PT Kumtura Digital Solutions, Bali (24 Agu – 16 Des 2026), membangun platform B2B SaaS InviteU, QA sistem, dan pemasaran digital.",
      eduHeading: "PENDIDIKAN",
      eduMeta: "Magang Frontend Dev • Agu – Des 2026",
      expHeading: "PENGALAMAN",
      expRole1: "Frontend Developer (Magang)",
      expRole2: "Proyek Akhir: InviteU SaaS",
      expOrg2: "23 Rute & Dasbor Multi-Peran",
      skillsHeading: "KEAHLIAN",
      ctaArchive: "Lihat Arsip Mingguan →",
      ctaFirstWeek: "Baca Minggu Pertama",
      archiveTitle: "Arsip Catatan Mingguan",
      archiveSub:
        "Jelajahi seluruh dokumentasi kegiatan mingguan selama 16 minggu. Gunakan filter bulan atau pencarian untuk menemukan topik tertentu.",
      searchCaption: "CARI TOPIK, ALAT, ATAU MINGGU",
      searchPlaceholder: "Misal: InviteU, Midtrans, QA, Monev...",
      filterAll: "SEMUA MINGGU",
      filterM1: "BULAN PERTAMA",
      filterM2: "BULAN KEDUA",
      filterM3: "BULAN KETIGA",
      filterM4: "BULAN KEEMPAT",
      projectsTitle: "Karya & Proyek Magang",
      projectsSub:
        "Ringkasan proyek utama yang dikerjakan selama magang beserta peran, teknologi, dan hasil akhirnya.",
      notesTitle: "Notulensi & Kesimpulan Akhir Magang",
      notesSub:
        "Ringkasan pengalaman kerja di PT Kumtura Digital Solutions, keterampilan yang diperoleh, kendala selama pelaksanaan, serta catatan penutup."
    },
    en: {
      brandTitle: "Internship Logbook",
      navProfile: "Profile",
      navArchive: "Weekly Archive",
      navProjects: "Projects",
      navNotes: "Field Notes",
      startReading: "Start Reading",
      helloDisplay: "HELLO",
      helloSub: "I'm Timothy Sitanggang.",
      helloBody1:
        "Undiksha student completing a 16-week Frontend Developer internship at PT Kumtura Digital Solutions, Bali (Aug 24 – Dec 16, 2026), building the InviteU B2B SaaS platform, QA testing, and digital marketing.",
      eduHeading: "EDUCATION",
      eduMeta: "Frontend Dev Intern • Aug – Dec 2026",
      expHeading: "EXPERIENCE",
      expRole1: "Frontend Developer (Intern)",
      expRole2: "Capstone Project: InviteU SaaS",
      expOrg2: "23 Routes & Multi-Role Dashboards",
      skillsHeading: "SKILLS",
      ctaArchive: "Browse Weekly Archive →",
      ctaFirstWeek: "Read First Week",
      archiveTitle: "Weekly Logbook Archive",
      archiveSub:
        "Explore all 16 weeks of internship documentation. Use the month filter or search bar to find specific topics.",
      searchCaption: "SEARCH TOPIC, TOOL, OR WEEK",
      searchPlaceholder: "e.g. InviteU, Midtrans, QA, Monev...",
      filterAll: "ALL WEEKS",
      filterM1: "FIRST MONTH",
      filterM2: "SECOND MONTH",
      filterM3: "THIRD MONTH",
      filterM4: "FOURTH MONTH",
      projectsTitle: "Internship Works & Projects",
      projectsSub:
        "Summary of the main projects developed during the internship along with roles, technologies, and outcomes.",
      notesTitle: "Final Internship Notes & Conclusion",
      notesSub:
        "Summary of work experience at PT Kumtura Digital Solutions, skills gained, challenges faced, and closing remarks."
    }
  };

  const langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.id;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    if (searchInput && dict.searchPlaceholder) {
      searchInput.placeholder = dict.searchPlaceholder;
    }
    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    localStorage.setItem("timothy-logbook-lang", lang);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const savedLang = localStorage.getItem("timothy-logbook-lang") || "id";
  applyLanguage(savedLang);

  // Initial render
  renderEntries();
  renderNotebook();
  syncFromHash();
})();
