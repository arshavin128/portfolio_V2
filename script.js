(function () {
  "use strict";

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- bootstrap mobile menu auto-close on link click ---------- */
  var navCollapseEl = document.getElementById("mainNavbar");
  if (navCollapseEl && window.bootstrap) {
    navCollapseEl.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && navCollapseEl.classList.contains("show")) {
        var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  }

  /* ---------- repeated scroll reveal ---------- */
  var reveals = document.querySelectorAll(
    ".about, .about__title, .stack__header, .stack__group, .works__title, .project-card, .edu__item, .cert__header, .coverflow, .foot__head-row, .foot__col, .contact__form, .foot__mark"
  );

  if (!("IntersectionObserver" in window) || calm) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-inview"); });
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
        } else {
          entry.target.classList.remove("is-inview");
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    Array.prototype.forEach.call(reveals, function (el) { revealer.observe(el); });
  }

  /* ---------- project rail ---------- */
  var rail = document.querySelector(".works__rail");
  var railArrows = document.querySelectorAll(".works__arrow");
  var bar = document.querySelector(".works__progress span");

  function step() {
    var card = rail ? rail.querySelector(".project-card") : null;
    if (!card) return rail ? rail.clientWidth * 0.8 : 300;
    var gap = parseFloat(window.getComputedStyle(rail).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  function syncRail() {
    if (!rail) return;
    var max = rail.scrollWidth - rail.clientWidth;
    Array.prototype.forEach.call(railArrows, function (btn) {
      var back = btn.getAttribute("data-dir") === "-1";
      btn.disabled = back ? rail.scrollLeft <= 2 : rail.scrollLeft >= max - 2;
    });

    if (!bar) return;
    var frac = rail.clientWidth / rail.scrollWidth;
    var ratio = max > 0 ? rail.scrollLeft / max : 0;
    bar.style.width = (frac * 100).toFixed(2) + "%";
    bar.style.transform = "translateX(" + (ratio * (1 - frac) / frac * 100).toFixed(2) + "%)";
  }

  if (rail) {
    Array.prototype.forEach.call(railArrows, function (btn) {
      btn.addEventListener("click", function () {
        rail.scrollBy({ left: step() * Number(btn.getAttribute("data-dir")), behavior: "smooth" });
      });
    });
    rail.addEventListener("scroll", syncRail, { passive: true });
    window.addEventListener("resize", syncRail);
    syncRail();
  }

/* ---------- competency tabs (otomatis berganti + pause saat hover) ---------- */
  var processSection = document.getElementById("process");
  var words = document.querySelectorAll(".process__word");
  var dots = document.querySelectorAll(".process__dot");
  var texts = document.querySelectorAll(".process__text");
  var shots = document.querySelectorAll(".process__shot");
  var current = 0;
  var processTimer = null;
  var AUTO_INTERVAL = 4000; // Berganti otomatis setiap 4 detik (4000 ms)

  function swap(next) {
    if (!words.length) return;
    next = (next + words.length) % words.length;
    if (next === current || !words[next]) return;

    var prev = current;
    current = next;

    [texts[prev], shots[prev]].forEach(function (el) {
      el.classList.remove("is-active");
      el.classList.add("is-leaving");
    });
    [texts[next], shots[next]].forEach(function (el) {
      el.classList.remove("is-leaving");
      el.classList.add("is-active");
    });
    window.setTimeout(function () {
      texts[prev].classList.remove("is-leaving");
      shots[prev].classList.remove("is-leaving");
    }, 650);

    [words, dots].forEach(function (group) {
      Array.prototype.forEach.call(group, function (el, i) {
        el.classList.toggle("is-active", i === next);
        el.setAttribute("aria-pressed", String(i === next));
      });
    });
  }

  function startProcessAuto() {
    if (calm || words.length <= 1) return;
    stopProcessAuto();
    processTimer = window.setInterval(function () {
      swap(current + 1);
    }, AUTO_INTERVAL);
  }

  function stopProcessAuto() {
    if (processTimer) {
      window.clearInterval(processTimer);
      processTimer = null;
    }
  }

  Array.prototype.forEach.call(words, function (el, i) {
    el.addEventListener("click", function () {
      swap(i);
      startProcessAuto(); // Reset timer setelah diklik manual
    });
  });

  Array.prototype.forEach.call(dots, function (el, i) {
    el.addEventListener("click", function () {
      swap(i);
      startProcessAuto();
    });
  });

  // Jeda pergantian otomatis saat kursor diarahkan ke bagian ini agar nyaman dibaca
  if (processSection) {
    processSection.addEventListener("mouseenter", stopProcessAuto);
    processSection.addEventListener("mouseleave", startProcessAuto);
  }

  startProcessAuto();

  /* ---------- bilingual dictionary (ID <-> EN) & dark mode ---------- */
  var i18nData = {
    id: {
      bgm_toast_title: "Sedang Diputar",
      bgm_toast_song: "Lady Killers II x Tumblr Girls",
      nav_stack: "Alat",
      stack_kicker: "KEAHLIAN &amp; PERANGKAT",
      stack_title: "Alat Saya",
      stack_cat1_title: "Web &amp; Pemrograman",
      stack_cat1_desc: "Bahasa pemrograman dan framework antarmuka untuk membangun website responsif serta aplikasi berbasis objek.",
      stack_cat2_title: "Database &amp; Server",
      stack_cat2_desc: "Sistem manajemen basis data relasional (DDL, DML, DCL) dan lingkungan server lokal untuk pengembangan.",
      stack_cat3_title: "Jaringan &amp; Tools",
      stack_cat3_desc: "Perangkat administrasi jaringan router, editor kode, serta platform version control dan deployment.",
      nav_about: "Tentang",
      nav_edu: "Pendidikan",
      nav_cert: "Sertifikat",
      nav_project: "Proyek",
      nav_contact: "Kontak",
      hero_class: "XI TJKT 1 &middot; Absen 10",
      hero_role: "Jaringan, Database &amp; Web Dev",
      scroll_down: "Gulir ke bawah",
      title_about: "Tentang Aku",
      about_bio: "&ldquo;Selamat datang di portofolio digital saya. Nama saya Ega dari kelas XI TJKT 1 (No. Absen 10). Portofolio ini disusun sebagai wadah dokumentasi dan unjuk kerja atas kompetensi yang saya pelajari di bidang Teknik Jaringan Komputer dan Telekomunikasi, administrasi basis data, serta pemrograman.&rdquo;",
      about_note: "Arshavin Dega Nazaro &middot; Siswa SMKN 1 Blitar &middot; Kota Blitar, Jawa Timur",
      skill_net: "MikroTik &amp; Jaringan Komputer",
      title_edu: "Pendidikan",
      edu_now: "2025 &mdash; Sekarang",
      edu_smk_major: "Teknik Jaringan Komputer dan Telekomunikasi (XI TJKT 1)",
      edu_mts_major: "Pendidikan Menengah Pertama",
      edu_sd_name: "SDI Aisyiyah Suruhwadang",
      edu_sd_major: "Pendidikan Dasar Islam",
      cert_kicker: "03 / 05 &mdash; PENCAPAIAN",
      title_cert: "Sertifikat",
      cert_lead: "Dokumentasi sertifikat uji kompetensi keahlian dan penghargaan olimpiade tingkat regional hingga nasional.",
      cert_zoom: "Perbesar Sertifikat",
      title_project: "Proyek",
      project_lead: "Kumpulan proyek praktikum dan pengembangan mandiri di bidang administrasi jaringan MikroTik, perancangan basis data relasional, serta pemrograman web dan Java.",
      project_cta: "Hubungi<br />Saya",
      project_label: "Proyek &amp; Praktikum Terpilih",
      p1_meta: "Aplikasi Kasir Web &middot; HTML/CSS/JS <i>&middot;</i> 2026",
      p2_title: "Portofolio Web (Versi Awal)",
      p2_meta: "Arsip Website Profil Siswa &middot; GitHub Pages <i>&middot;</i> 2026",      p3_title: "DB Perpustakaan",
      p4_meta: "RouterOS, Web Proxy &amp; Custom Login <i>&middot;</i> 2026",
      p3_tip: "Dijalankan secara lokal (XAMPP/phpMyAdmin), jadi tidak ada versi online.",
      p4_tip: "Dikonfigurasi langsung di router MikroTik, jadi tidak ada versi online yang bisa dibuka.",
      proc_net: "Konfigurasi jaringan menggunakan MikroTik Winbox, manajemen bandwidth queue, pengaturan NAT dan Web Proxy redirect, serta kustomisasi halaman login Hotspot.",
      proc_db: "Perancangan dan administrasi basis data relasional menggunakan MySQL dan MariaDB di lingkungan XAMPP/phpMyAdmin dengan penguasaan query DDL, DML, serta DCL (90%).",
      proc_code: "Pengembangan antarmuka web responsif dengan HTML, CSS, dan JavaScript di Visual Studio Code serta pemrograman berorientasi objek menggunakan bahasa Java (70%).",
      title_contact: "Kontak",
      foot_nav: "Navigasi",
      foot_home: "Beranda",
      foot_social: "Sosial &amp; Kontak",
      form_title: "Kirim Pesan",
      form_name: "Nama Anda",
      form_email: "Email Anda",
      form_msg: "Tulis pesan atau ajakan kolaborasi...",
      form_btn: "Kirim Pesan",
      form_alert: "Terima kasih! Pesan Anda telah dikirim.",
      form_sending: "Mengirim...",
      form_error: "Maaf, pesan gagal dikirim. Periksa koneksi lalu coba lagi.",
      foot_class: "XI TJKT 1 &middot; No. Absen 10",
      certs: [
        {
          tag: "Sertifikat Kompetensi · KKNI Level II",
          title: "Uji Kompetensi Keahlian TKJ (Predikat: Kompeten)",
          desc: "Skema Sertifikasi KKNI Level II pada Kompetensi Keahlian Teknik Komputer Jaringan — SMKN 1 Blitar & CV. FIA Sejahtera Abadi (23 Juni 2026)."
        },
        {
          tag: "Medali Perak Nasional · Peringkat 6",
          title: "Radar Science Competition (RSC) — Bahasa Inggris",
          desc: "Peraih Medali Perak Bidang Bahasa Inggris Jenjang SMP/MTs/Sederajat yang diselenggarakan PT Pateron Edukasi Indonesia × Radar Blitar (15 Maret 2025)."
        },
        {
          tag: "Peringkat 4 dari 90 Peserta",
          title: "Blitar Olympiad of Science (BIOS) — Bahasa Inggris",
          desc: "Babak Penyisihan Olimpiade Bidang Bahasa Inggris Jenjang SMA/SMK/MA oleh Pateron Indonesia & Pemerintah Kelurahan Kepanjenkidul (2 Mei 2026)."
        },
        {
          tag: "Juara 4 Regional · Level 4",
          title: "Jenius Science Olympiad (JSO) — Bahasa Inggris",
          desc: "Juara 4 Bahasa Inggris Level 4 Babak Penyisihan Jenius Science Olympiad yang diselenggarakan oleh Yayasan Intan Mutia (2025)."
        },
        {
          tag: "Finalis Provinsi Jawa Timur",
          title: "Finalis Provinsi JSO — Bahasa Inggris Level 4",
          desc: "Finalis Provinsi Jawa Timur Jenius Science Olympiad (JSO) Mata Pelajaran Bahasa Inggris Level 4 di Malang oleh Yayasan Intan Mutia (11 Mei 2025)."
        }
      ]
    },
    en: {
      bgm_toast_title: "Now Playing",
      bgm_toast_song: "Lady Killers II x Tumblr Girls",
      nav_stack: "Tools",
      stack_kicker: "SKILLS &amp; TOOLS",
      stack_title: "My Tech Stack",
      stack_cat1_title: "Web &amp; Programming",
      stack_cat1_desc: "Programming languages and UI frameworks for building responsive websites and object-oriented applications.",
      stack_cat2_title: "Database &amp; Server",
      stack_cat2_desc: "Relational database management systems (DDL, DML, DCL) and local server environments for development.",
      stack_cat3_title: "Networking &amp; Tools",
      stack_cat3_desc: "Router network administration tools, code editors, as well as version control and deployment platforms.",
      nav_about: "About Me",
      nav_edu: "Education",
      nav_cert: "Certificate",
      nav_project: "Project",
      nav_contact: "Contact",
      hero_class: "XI TJKT 1 &middot; Attendance No. 10",
      hero_role: "Networking, Database &amp; Web Dev",
      scroll_down: "Scroll down",
      title_about: "About Me",
      about_bio: "&ldquo;Welcome to my digital portfolio. My name is Ega from class XI TJKT 1 (No. 10). This portfolio serves as a documentation and showcase of the competencies I have learned in Computer Network &amp; Telecommunications Engineering, database administration, and programming.&rdquo;",
      about_note: "Arshavin Dega Nazaro &middot; Student at SMKN 1 Blitar &middot; Blitar City, East Java",
      skill_net: "MikroTik &amp; Computer Networking",
      title_edu: "Education",
      edu_now: "2025 &mdash; Present",
      edu_smk_major: "Computer Network and Telecommunications Engineering (XI TJKT 1)",
      edu_mts_major: "Junior High School",
      edu_sd_major: "Islamic Elementary Education",
      cert_kicker: "03 / 05 &mdash; ACHIEVEMENTS",
      title_cert: "Certificate",
      cert_lead: "Documentation of vocational competency certifications and regional to national olympiad awards.",
      cert_zoom: "Enlarge Certificate",
      title_project: "Project",
      project_lead: "A collection of lab assignments and independent projects in MikroTik network administration, relational database design, as well as web and Java programming.",
      project_cta: "Get in<br />Touch",
      project_label: "Selected Projects &amp; Labs",
      p1_meta: "Web Cashier App &middot; HTML/CSS/JS <i>&middot;</i> 2026",
      p2_title: "Web Portfolio (Initial Version)",
      p2_meta: "Student Profile Website Archive &middot; GitHub Pages <i>&middot;</i> 2026",      p3_title: "Library Database",
      p4_meta: "RouterOS, Web Proxy &amp; Custom Login <i>&middot;</i> 2026",
      p3_tip: "Runs locally (XAMPP/phpMyAdmin), so there is no online version.",
      p4_tip: "Configured directly on a MikroTik router, so there is no online version to open.",
      proc_net: "Network configuration using MikroTik Winbox, bandwidth queue management, NAT and Web Proxy redirects, and custom Hotspot login page design.",
      proc_db: "Relational database design and administration using MySQL and MariaDB in XAMPP/phpMyAdmin environments with DDL, DML, and DCL queries (90%).",
      proc_code: "Responsive web interface development using HTML, CSS, and JavaScript in Visual Studio Code alongside object-oriented programming in Java (70%).",
      title_contact: "Contact",
      foot_nav: "Navigation",
      foot_home: "Home",
      foot_social: "Social &amp; Contact",
      form_title: "Send a Message",
      form_name: "Your Name",
      form_email: "Your Email",
      form_msg: "Write a message or collaboration inquiry...",
      form_btn: "Send Message",
      form_alert: "Thank you! Your message has been sent.",
      form_sending: "Sending...",
      form_error: "Sorry, your message could not be sent. Check your connection and try again.",
      foot_class: "XI TJKT 1 &middot; Attendance No. 10",
      certs: [
        {
          tag: "Certificate of Competency · KKNI Level II",
          title: "Computer & Network Engineering Competency Test (Competent)",
          desc: "KKNI Level II Certification Scheme in Computer Network Engineering — SMKN 1 Blitar & CV. FIA Sejahtera Abadi (June 23, 2026)."
        },
        {
          tag: "National Silver Medalist · Rank 6",
          title: "Radar Science Competition (RSC) — English",
          desc: "Silver Medalist in English for Junior High School level organized by PT Pateron Edukasi Indonesia × Radar Blitar (March 15, 2025)."
        },
        {
          tag: "Rank 4 out of 90 Participants",
          title: "Blitar Olympiad of Science (BIOS) — English",
          desc: "Preliminary Round of English Olympiad for High School/Vocational level by Pateron Indonesia & Kepanjenkidul Subdistrict Government (May 2, 2026)."
        },
        {
          tag: "4th Place Regional · Level 4",
          title: "Jenius Science Olympiad (JSO) — English",
          desc: "4th Place in English Level 4 Preliminary Round of Jenius Science Olympiad organized by Yayasan Intan Mutia (2025)."
        },
        {
          tag: "East Java Provincial Finalist",
          title: "Provincial Finalist JSO — English Level 4",
          desc: "East Java Provincial Finalist at Jenius Science Olympiad (JSO) English Level 4 in Malang organized by Yayasan Intan Mutia (May 11, 2025)."
        }
      ]
    }
  };

  var currentLang = localStorage.getItem("portfolio_lang") || "id";
  var langToggle = document.getElementById("lang-toggle");
  var themeToggle = document.getElementById("theme-toggle");

  if (localStorage.getItem("portfolio_theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  function spawnThemeRipple(btn, toDark) {
    if (calm || !btn) return;
    var rect = btn.getBoundingClientRect();
    var ripple = document.createElement("span");
    ripple.className = "theme-ripple";
    ripple.style.left = (rect.left + rect.width / 2) + "px";
    ripple.style.top = (rect.top + rect.height / 2) + "px";
    ripple.style.background = toDark
      ? "radial-gradient(circle, rgba(16,19,25,0.95) 0%, rgba(16,19,25,0) 70%)"
      : "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%)";
    document.body.appendChild(ripple);
    window.setTimeout(function () { ripple.remove(); }, 800);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
      themeToggle.classList.remove("is-spinning");
      void themeToggle.offsetWidth;
      themeToggle.classList.add("is-spinning");
      spawnThemeRipple(themeToggle, isDark);
    });
  }

  /* ---------- certificate 3D coverflow & bootstrap modal ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".coverflow__slide"));
  var certPrev = document.getElementById("cert-prev");
  var certNext = document.getElementById("cert-next");
  var certCounter = document.getElementById("cert-counter");
  var certInfo = document.getElementById("cert-info");
  var certTag = document.getElementById("cert-tag");
  var certTitle = document.getElementById("cert-title");
  var certDesc = document.getElementById("cert-desc");
  var certZoomBtn = document.getElementById("cert-zoom-btn");

  var certModalEl = document.getElementById("certModal");
  var certModalImg = document.getElementById("cert-modal-img");
  var certModalLabel = document.getElementById("certModalLabel");
  var bsCertModal = (certModalEl && window.bootstrap) ? new bootstrap.Modal(certModalEl) : null;

  var activeCert = 0;

  function openActiveCertModal() {
    var slide = slides[activeCert];
    if (!slide || !bsCertModal) return;
    var img = slide.querySelector("img");
    var certData = i18nData[currentLang].certs[activeCert];
    certModalImg.src = img.src;
    certModalImg.alt = img.alt;
    certModalLabel.textContent = certData ? certData.title : img.alt;
    bsCertModal.show();
  }

  function renderCoverflow(nextIndex) {
    var total = slides.length;
    if (!total) return;
    activeCert = (nextIndex + total) % total;

    slides.forEach(function (slide, i) {
      slide.classList.remove("is-center", "is-prev-1", "is-next-1", "is-prev-2", "is-next-2", "is-hidden");
      var diff = i - activeCert;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (diff === 0) slide.classList.add("is-center");
      else if (diff === -1) slide.classList.add("is-prev-1");
      else if (diff === 1) slide.classList.add("is-next-1");
      else if (diff === -2) slide.classList.add("is-prev-2");
      else if (diff === 2) slide.classList.add("is-next-2");
      else slide.classList.add("is-hidden");
    });

    if (certCounter) {
      certCounter.textContent =
        String(activeCert + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    }

    var certData = i18nData[currentLang].certs[activeCert];
    if (certInfo && certData) {
      certInfo.classList.add("is-switching");
      window.setTimeout(function () {
        if (certTag) certTag.textContent = certData.tag;
        if (certTitle) certTitle.textContent = certData.title;
        if (certDesc) certDesc.textContent = certData.desc;
        certInfo.classList.remove("is-switching");
      }, 110);
    }
  }

  var langAnimating = false;

  function updateTextsImmediate(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;

    if (langToggle) {
      langToggle.textContent = lang === "id" ? "ID → EN" : "EN → ID";
    }

    var dict = i18nData[lang];
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-placeholder]"), function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    renderCoverflow(activeCert);
  }

  function applyLanguageAnimated(lang) {
    if (calm || langAnimating) {
      updateTextsImmediate(lang);
      return;
    }
    langAnimating = true;

    var i18nNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
    i18nNodes.forEach(function (el, idx) {
      el.style.setProperty("--lang-delay", Math.min(idx * 14, 240) + "ms");
    });

    document.body.classList.add("is-lang-out");

    window.setTimeout(function () {
      updateTextsImmediate(lang);
      document.body.classList.remove("is-lang-out");
      document.body.classList.add("is-lang-in");
      void document.body.offsetHeight;

      requestAnimationFrame(function () {
        document.body.classList.remove("is-lang-in");
      });

      window.setTimeout(function () {
        i18nNodes.forEach(function (el) { el.style.removeProperty("--lang-delay"); });
        langAnimating = false;
      }, 450);
    }, 260);
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguageAnimated(currentLang === "id" ? "en" : "id");
    });
  }

  slides.forEach(function (slide, idx) {
    slide.addEventListener("click", function () {
      if (idx === activeCert) openActiveCertModal();
      else renderCoverflow(idx);
    });
  });

  if (certPrev) certPrev.addEventListener("click", function () { renderCoverflow(activeCert - 1); });
  if (certNext) certNext.addEventListener("click", function () { renderCoverflow(activeCert + 1); });
  if (certZoomBtn) certZoomBtn.addEventListener("click", openActiveCertModal);

  updateTextsImmediate(currentLang);

  /* ---------- custom corner cursor (nav, certificate & project cards) ---------- */
  var cursorEl = document.getElementById("corner-cursor");
  var cursorBox = cursorEl ? cursorEl.querySelector(".corner-cursor__box") : null;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursorEl && cursorBox && canHover && !calm) {
    var mouseX = window.innerWidth / 2;
    var mouseY = window.innerHeight / 2;
    var curX = mouseX, curY = mouseY, curW = 34, curH = 34, targetW = 34, targetH = 34;
    var snapTarget = null, snapMode = "", snapPadX = 12, snapPadY = 12;

    var projectCards = Array.prototype.slice.call(document.querySelectorAll(".works__rail .project-card"));
    var certSlides = Array.prototype.slice.call(document.querySelectorAll(".coverflow__slide"));
    var navItems = Array.prototype.slice.call(
      document.querySelectorAll(".navbar-brand, .custom-navbar .nav-link, .nav__tool-btn, .nav__cta")
    );

    function findTargetUnderCursor(x, y) {
      for (var n = 0; n < navItems.length; n++) {
        var nr = navItems[n].getBoundingClientRect();
        if (nr.width === 0 || nr.height === 0) continue;
        if (x >= nr.left - 6 && x <= nr.right + 6 && y >= nr.top - 4 && y <= nr.bottom + 4) {
          return { el: navItems[n], mode: "nav", padX: 12, padY: 8 };
        }
      }
      for (var c = 0; c < certSlides.length; c++) {
        if (!certSlides[c].classList.contains("is-center")) continue;
        var cr = certSlides[c].getBoundingClientRect();
        if (x >= cr.left - 14 && x <= cr.right + 14 && y >= cr.top - 14 && y <= cr.bottom + 14) {
          return { el: certSlides[c], mode: "card", padX: 14, padY: 14 };
        }
      }
      for (var p = 0; p < projectCards.length; p++) {
        var media = projectCards[p].querySelector(".card__media") || projectCards[p];
        var pr = media.getBoundingClientRect();
        if (x >= pr.left - 16 && x <= pr.right + 16 && y >= pr.top - 16 && y <= pr.bottom + 16) {
          return { el: media, mode: "card", padX: 14, padY: 14 };
        }
      }
      return null;
    }

    document.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorEl.classList.add("is-visible");

      var hit = findTargetUnderCursor(mouseX, mouseY);
      if (hit) {
        snapTarget = hit.el;
        snapMode = hit.mode;
        snapPadX = hit.padX;
        snapPadY = hit.padY;
        cursorEl.classList.toggle("is-snapped-nav", snapMode === "nav");
        cursorEl.classList.toggle("is-snapped-card", snapMode === "card");
        cursorEl.classList.remove("is-link");
      } else {
        snapTarget = null;
        snapMode = "";
        cursorEl.classList.remove("is-snapped-nav", "is-snapped-card");
        var isInteractive = e.target.closest("a, button, input, textarea, .coverflow__slide");
        cursorEl.classList.toggle("is-link", Boolean(isInteractive));
      }
    });

    document.addEventListener("mouseleave", function () {
      cursorEl.classList.remove("is-visible");
    });

    function animateCursor() {
      var goalX = mouseX, goalY = mouseY;
      if (snapTarget) {
        var r = snapTarget.getBoundingClientRect();
        goalX = r.left + r.width / 2;
        goalY = r.top + r.height / 2;
        targetW = r.width + snapPadX;
        targetH = r.height + snapPadY;
      } else if (cursorEl.classList.contains("is-link")) {
        targetW = 46; targetH = 46;
      } else {
        targetW = 34; targetH = 34;
      }

      curX += (goalX - curX) * 0.24;
      curY += (goalY - curY) * 0.24;
      curW += (targetW - curW) * 0.24;
      curH += (targetH - curH) * 0.24;

      cursorEl.style.transform = "translate3d(" + curX.toFixed(2) + "px, " + curY.toFixed(2) + "px, 0)";
      cursorBox.style.width = curW.toFixed(1) + "px";
      cursorBox.style.height = curH.toFixed(1) + "px";
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  /* ---------- footer wordmark proportional sizing ---------- */
  var mark = document.querySelector(".foot__mark");
  function fitMark() {
    if (!mark) return;
    var box = mark.parentElement;
    var cs = window.getComputedStyle(box);
    var avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;

    mark.style.fontSize = "100px";
    var range = document.createRange();
    range.selectNodeContents(mark);
    var width = range.getBoundingClientRect().width;
    if (!width) return;
    var targetSize = Math.min(100 * avail / width * 0.48, 260);
    mark.style.fontSize = targetSize.toFixed(2) + "px";
  }

  fitMark();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMark);
  window.addEventListener("resize", fitMark);

  /* ---------- interactive 3D tilt on EGA wordmark ---------- */
if (mark && !calm) {
  mark.addEventListener("mousemove", function (e) {
    var rect = mark.getBoundingClientRect();
    var relX = (e.clientX - rect.left) / rect.width - 0.5;
    var relY = (e.clientY - rect.top) / rect.height - 0.5;
    mark.style.transform =
      "perspective(900px) rotateY(" + (relX * 14).toFixed(2) + "deg) rotateX(" + (-relY * 10).toFixed(2) + "deg)";
  });

  mark.addEventListener("mouseleave", function () {
    mark.style.transform = "";
  });
}

/* ---------- interactive photo-to-sketch clip-path reveal ---------- */
  var revealContainer = document.getElementById("reveal-container");
  var revealOverlay = document.getElementById("reveal-overlay");

  if (revealContainer && revealOverlay && !calm) {
    var revealRadius = 45; // Diperkecil menjadi 45px agar fokus di sekitar kursor

    revealContainer.addEventListener("mousemove", function (e) {
      var rect = revealContainer.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      revealOverlay.style.clipPath = "circle(" + revealRadius + "px at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)";
    });

    revealContainer.addEventListener("mouseleave", function () {
      revealOverlay.style.clipPath = "circle(0px at 0px 0px)";
    });
  }

/* ---------- background music (BGM) toggle with first-play toast pop-up ---------- */
  var bgmAudio = document.getElementById("bgm-audio");
  var bgmToggle = document.getElementById("bgm-toggle");
  var bgmToastEl = document.getElementById("bgmToast");

  if (bgmAudio && bgmToggle) {
    var TARGET_VOL = 0.35;
    var fadeTimer = null;
    var hasShownMusicPopup = false; // Penanda agar pop-up hanya muncul saat pertama kali dinyalakan

    function showFirstPlayPopup() {
      if (hasShownMusicPopup || !bgmToastEl || typeof bootstrap === "undefined") return;
      hasShownMusicPopup = true;
      var toastInstance = bootstrap.Toast.getOrCreateInstance(bgmToastEl);
      toastInstance.show();
    }

    function fadeAudio(toVol, onDone) {
      if (fadeTimer) window.clearInterval(fadeTimer);
      fadeTimer = window.setInterval(function () {
        var diff = toVol - bgmAudio.volume;
        if (Math.abs(diff) <= 0.04) {
          bgmAudio.volume = toVol;
          window.clearInterval(fadeTimer);
          fadeTimer = null;
          if (onDone) onDone();
        } else {
          bgmAudio.volume = Math.max(0, Math.min(1, bgmAudio.volume + (diff > 0 ? 0.04 : -0.04)));
        }
      }, 40);
    }

    function setMusicState(playing) {
      bgmToggle.classList.toggle("is-playing", playing);
      bgmToggle.setAttribute("aria-pressed", String(playing));
    }

    bgmToggle.addEventListener("click", function () {
      if (bgmAudio.paused) {
        bgmAudio.volume = 0;
        var playPromise = bgmAudio.play();
        if (playPromise !== undefined) {
          playPromise.then(function () {
            setMusicState(true);
            fadeAudio(TARGET_VOL);
            showFirstPlayPopup(); // Munculkan pop-up Bootstrap Toast pertama kali
          }).catch(function () {
            setMusicState(false);
          });
        }
      } else {
        fadeAudio(0, function () {
          bgmAudio.pause();
          setMusicState(false);
        });
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && !bgmAudio.paused) {
        bgmAudio.pause();
        bgmAudio.dataset.wasPlaying = "true";
        setMusicState(false);
      } else if (!document.hidden && bgmAudio.dataset.wasPlaying === "true") {
        delete bgmAudio.dataset.wasPlaying;
        bgmAudio.play().then(function () {
          setMusicState(true);
          fadeAudio(TARGET_VOL);
        }).catch(function () {});
      }
    });
  }

  /* ---------- background snowfall effect (only on #hero) ---------- */
  var snowCanvas = document.getElementById("hero-snow");
  var heroEl = document.getElementById("hero");

  if (snowCanvas && heroEl && !calm) {
    var ctx = snowCanvas.getContext("2d");
    var flakes = [];
    var flakeCount = 55;
    var snowAnimId = null;
    var isHeroVisible = true;

    function resizeSnow() {
      snowCanvas.width = heroEl.offsetWidth;
      snowCanvas.height = heroEl.offsetHeight;
    }

    function createFlakes() {
      flakes = [];
      for (var i = 0; i < flakeCount; i++) {
        flakes.push({
          x: Math.random() * snowCanvas.width,
          y: Math.random() * snowCanvas.height,
          r: Math.random() * 2.8 + 1.2,
          speedY: Math.random() * 0.85 + 0.35,
          drift: Math.random() * 0.5 - 0.25,
          phase: Math.random() * Math.PI * 2,
          opacity: Math.random() * 0.45 + 0.25
        });
      }
    }

    function drawSnow() {
      if (!isHeroVisible) return;
      ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

      var isDark = document.body.classList.contains("dark-mode");

      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += 0.015;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * 0.35 + f.drift;

        if (f.y > snowCanvas.height + 5) {
          f.y = -5;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width + 5) f.x = -5;
        if (f.x < -5) f.x = snowCanvas.width + 5;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? "rgba(255, 255, 255, " + f.opacity + ")"
          : "rgba(100, 116, 139, " + (f.opacity * 0.65) + ")";
        ctx.fill();
      }

      snowAnimId = window.requestAnimationFrame(drawSnow);
    }

    resizeSnow();
    createFlakes();
    drawSnow();

    window.addEventListener("resize", function () {
      resizeSnow();
      createFlakes();
    });

    // Hemat baterai & CPU: jeda animasi salju saat user scroll ke bawah meninggalkan beranda
    if ("IntersectionObserver" in window) {
      var snowObserver = new IntersectionObserver(function (entries) {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !snowAnimId) {
          drawSnow();
        } else if (!isHeroVisible && snowAnimId) {
          window.cancelAnimationFrame(snowAnimId);
          snowAnimId = null;
        }
      }, { threshold: 0.05 });
      snowObserver.observe(heroEl);
    }
  }

  /* ---------- contact form: kirim via fetch, tanpa pindah halaman ---------- */
  var contactForm = document.getElementById("contact-form");
  var contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus && window.fetch && window.FormData) {
    var contactBtn = contactForm.querySelector('button[type="submit"]');

    function setContactStatus(text, type) {
      contactStatus.textContent = text;
      contactStatus.classList.remove("is-success", "is-error");
      if (type) contactStatus.classList.add(type);
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (contactBtn && contactBtn.disabled) return;

      setContactStatus("", null);
      if (contactBtn) {
        contactBtn.disabled = true;
        contactBtn.textContent = i18nData[currentLang].form_sending;
      }

      fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          contactForm.reset();
          setContactStatus(i18nData[currentLang].form_alert, "is-success");
        })
        .catch(function () {
          setContactStatus(i18nData[currentLang].form_error, "is-error");
        })
        .then(function () {
          if (contactBtn) {
            contactBtn.disabled = false;
            contactBtn.innerHTML = i18nData[currentLang].form_btn;
          }
        });
    });
  }

  /* ---------- tooltip label "Offline" di kartu proyek ---------- */
  if (typeof bootstrap !== "undefined" && bootstrap.Tooltip) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-tip-key]"), function (el) {
      new bootstrap.Tooltip(el, {
        trigger: "hover focus",
        placement: "top",
        title: function () {
          return i18nData[currentLang][el.getAttribute("data-tip-key")] || "";
        }
      });
    });
  }

  /* ---------- scrollspy: tandai menu navbar sesuai section yang sedang dilihat ---------- */
  var spyLinks = {};
  Array.prototype.forEach.call(document.querySelectorAll('.custom-navbar .nav-link[href^="#"]'), function (a) {
    spyLinks[a.getAttribute("href").slice(1)] = a;
  });

  // section -> id link navbar (section #process dianggap bagian dari Project)
  var spyMap = {
    "about": "about",
    "tech-stack": "tech-stack",
    "education": "education",
    "certificate": "certificate",
    "project": "project",
    "process": "project"
  };
  var spyOrder = ["about", "tech-stack", "education", "certificate", "project", "process"];
  var spyInView = {};
  var spyActive = null;

  function setSpyActive(linkId) {
    if (linkId === spyActive) return;
    spyActive = linkId;
    Object.keys(spyLinks).forEach(function (id) {
      var on = id === linkId;
      spyLinks[id].classList.toggle("is-active", on);
      if (on) spyLinks[id].setAttribute("aria-current", "true");
      else spyLinks[id].removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    // garis pengamat tipis di tengah layar
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        spyInView[entry.target.id] = entry.isIntersecting;
      });
      var active = null;
      spyOrder.forEach(function (id) {
        if (spyInView[id]) active = spyMap[id];
      });
      setSpyActive(active);
    }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });

    spyOrder.forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spyObserver.observe(sec);
    });
  }

})();