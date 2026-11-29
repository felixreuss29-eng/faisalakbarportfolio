/* ============================================================
   FAISAL AKBAR. — interaksi & animasi
   Marquee bervelositas · reveal kata · hover preview karya
   Tombol pill · offcanvas menu · fade/parallax ringan
   Foto HOME tetap diam — tanpa parallax atau efek pointer.
   ============================================================ */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Bilingual ID / EN ---------- */

  function readLanguage() {
    try {
      return localStorage.getItem('faisal-lang') === 'id' ? 'id' : 'en';
    } catch (error) {
      return 'en';
    }
  }

  function saveLanguage(language) {
    try {
      localStorage.setItem('faisal-lang', language);
    } catch (error) {}
  }

  var language = readLanguage();

  var copy = {
    'Bahasa': { id: 'Bahasa', en: 'Language' },
    'Halo': { id: 'Halo', en: 'Hello' },

    'FAISAL AKBAR, kembali ke atas': {
      id: 'FAISAL AKBAR, kembali ke atas',
      en: 'FAISAL AKBAR, back to top'
    },
    'FAISAL AKBAR, ke halaman utama': {
      id: 'FAISAL AKBAR, ke halaman utama',
      en: 'FAISAL AKBAR, back to home'
    },
    'Navigasi utama': { id: 'Navigasi utama', en: 'Main navigation' },
    'Navigasi seluler': { id: 'Navigasi seluler', en: 'Mobile navigation' },
    'Navigasi': { id: 'Navigasi', en: 'Navigation' },
    'Buka menu': { id: 'Buka menu', en: 'Open menu' },
    'Tutup menu': { id: 'Tutup menu', en: 'Close menu' },
    'Tutup pratinjau': { id: 'Tutup pratinjau', en: 'Close preview' },
    'Karya': { id: 'Karya', en: 'Work' },
    'Tentang': { id: 'Tentang', en: 'About' },
    'Kontak': { id: 'Kontak', en: 'Contact' },

    'Kreator Digital': { id: 'Kreator Digital', en: 'Digital Creator' },
    '& Desainer Web': { id: '& Desainer Web', en: '& Web Designer' },
    'Menjelajahi teknologi, desain digital,': {
      id: 'Menjelajahi teknologi, desain digital,',
      en: 'Exploring technology, digital design,'
    },
    'dan pengalaman web yang bermakna.': {
      id: 'dan pengalaman web yang bermakna.',
      en: 'and meaningful web experiences.'
    },

    'Karya / 01': { id: 'Karya / 01', en: 'Work / 01' },
    'Karya.': { id: 'Karya.', en: 'Work.' },
    'Satu karya digital yang sudah saya bangun: platform berita dan informasi terkini.': {
      id: 'Satu karya digital yang sudah saya bangun: platform berita dan informasi terkini.',
      en: 'One digital project I have built: a platform for news and current information.'
    },
    'Platform Berita Digital': {
      id: 'Platform Berita Digital',
      en: 'Digital News Platform'
    },
    '01 / Karya': { id: '01 / Karya', en: '01 / Work' },
    'Buka': { id: 'Buka', en: 'Open' },
    'Buka faisalnews.web.id di tab baru': {
      id: 'Buka faisalnews.web.id di tab baru',
      en: 'Open faisalnews.web.id in a new tab'
    },
    'Tampilan situs faisalnews.web.id': {
      id: 'Tampilan situs faisalnews.web.id',
      en: 'Preview of faisalnews.web.id'
    },
    'Kembali ke HOME': { id: 'Kembali ke HOME', en: 'Back to HOME' },

    'Tentang / 02': { id: 'Tentang / 02', en: 'About / 02' },
    'Saya membangun pengalaman digital yang sederhana, jelas, dan bermakna.': {
      id: 'Saya membangun pengalaman digital yang sederhana, jelas, dan bermakna.',
      en: 'I build digital experiences that are simple, clear, and meaningful.'
    },
    'Mahasiswa Sistem Informasi dari Riau yang merangkai desain dan teknologi menjadi karya yang tenang, konsisten, dan nyaman dipakai.': {
      id: 'Mahasiswa Sistem Informasi dari Riau yang merangkai desain dan teknologi menjadi karya yang tenang, konsisten, dan nyaman dipakai.',
      en: 'An Information Systems student from Riau who weaves design and technology into calm, consistent, and comfortable work.'
    },
    'Saya Faisal Akbar, mahasiswa Sistem Informasi di Antar Bangsa Jakarta asal Riau. Saya tertarik pada desain UI/UX dan pengembangan web, serta memanfaatkan teknologi dan AI untuk menciptakan karya digital yang sederhana, menarik, dan nyaman digunakan.': {
      id: 'Saya Faisal Akbar, mahasiswa Sistem Informasi di Antar Bangsa Jakarta asal Riau. Saya tertarik pada desain UI/UX dan pengembangan web, serta memanfaatkan teknologi dan AI untuk menciptakan karya digital yang sederhana, menarik, dan nyaman digunakan.',
      en: 'I am Faisal Akbar, an Information Systems student at Antar Bangsa Jakarta from Riau. I am interested in UI/UX design and web development, and use technology and AI to create digital work that is simple, engaging, and comfortable to use.'
    },
    'ASAL': { id: 'ASAL', en: 'ORIGIN' },
    'PENDIDIKAN': { id: 'PENDIDIKAN', en: 'EDUCATION' },
    'JURUSAN': { id: 'JURUSAN', en: 'MAJOR' },
    'KETERTARIKAN': { id: 'KETERTARIKAN', en: 'INTERESTS' },
    'Sistem Informasi': { id: 'Sistem Informasi', en: 'Information Systems' },
    'Teknologi · Web · Desain Digital': {
      id: 'Teknologi · Web · Desain Digital',
      en: 'Technology · Web · Digital Design'
    },
    'Keahlian': { id: 'Keahlian', en: 'Skills' },
    'Konsep & Desain Digital': {
      id: 'Konsep & Desain Digital',
      en: 'Digital Concept & Design'
    },
    'Perancangan Konsep Digital · UI/UX Design · Design Ideation · AI-Assisted Design · Microsoft Word': {
      id: 'Perancangan Konsep Digital · UI/UX Design · Design Ideation · AI-Assisted Design · Microsoft Word',
      en: 'Digital Concept Development · UI/UX Design · Design Ideation · AI-Assisted Design · Microsoft Word'
    },
    'Kemampuan Pribadi': { id: 'Kemampuan Pribadi', en: 'Personal Strengths' },
    'Kepemimpinan · Kolaborasi Tim · Pemecahan Masalah · Manajemen Waktu': {
      id: 'Kepemimpinan · Kolaborasi Tim · Pemecahan Masalah · Manajemen Waktu',
      en: 'Leadership · Team Collaboration · Problem Solving · Time Management'
    },
    'Peran & Organisasi': { id: 'Peran & Organisasi', en: 'Roles & Organizations' },
    'Sekretaris GMPRI – Riau': {
      id: 'Sekretaris GMPRI – Riau',
      en: 'Secretary of GMPRI – Riau'
    },
    'Menangani kesekretariatan mahasiswa GMPRI dan mendukung koordinasi kegiatan organisasi.': {
      id: 'Menangani kesekretariatan mahasiswa GMPRI dan mendukung koordinasi kegiatan organisasi.',
      en: 'Handled GMPRI student secretariat and supported coordination of organizational activities.'
    },
    'Wakil Presiden BEM Antar Bangsa Kabinet Suarasa': {
      id: 'Wakil Presiden BEM Antar Bangsa Kabinet Suarasa',
      en: 'Vice President of BEM Antar Bangsa, Suarasa Cabinet'
    },
    'Mendampingi pimpinan BEM, menyelaraskan program kerja, dan membantu kegiatan kemahasiswaan 2025–2026.': {
      id: 'Mendampingi pimpinan BEM, menyelaraskan program kerja, dan membantu kegiatan kemahasiswaan 2025–2026.',
      en: 'Supported BEM leadership, aligned work programs, and assisted student activities in 2025–2026.'
    },
    'Departemen Agama IPeMaRohil Jakarta': {
      id: 'Departemen Agama IPeMaRohil Jakarta',
      en: 'Religious Affairs Department of IPeMaRohil Jakarta'
    },
    'Mendukung kegiatan keagamaan mahasiswa dan pemuda Rokan Hilir di Jakarta.': {
      id: 'Mendukung kegiatan keagamaan mahasiswa dan pemuda Rokan Hilir di Jakarta.',
      en: 'Supported religious activities for students and youth from Rokan Hilir in Jakarta.'
    },
    'Penghargaan & Sertifikasi': {
      id: 'Penghargaan & Sertifikasi',
      en: 'Awards & Certifications'
    },
    'Juara 1': { id: 'Juara 1', en: '1st Place' },
    'Lomba pidato atau ceramah agama': {
      id: 'Lomba pidato atau ceramah agama',
      en: 'Religious Speech and Lecture Competition'
    },
    'Podium Sekolah Ponpes Dar Aswaja, Rokan Hilir, Riau.': {
      id: 'Podium Sekolah Ponpes Dar Aswaja, Rokan Hilir, Riau.',
      en: 'Winner at Dar Aswaja Islamic Boarding School, Rokan Hilir, Riau.'
    },
    'Lembaga Bahasa LIA': { id: 'Lembaga Bahasa LIA', en: 'LIA Language Institute' },
    'Program Bahasa Inggris tingkat dasar untuk dewasa (Elementary Levels).': {
      id: 'Program Bahasa Inggris tingkat dasar untuk dewasa (Elementary Levels).',
      en: 'Elementary-level English program for adults.'
    },
    'Workshop desain web di Aula STMIK Antar Bangsa, 1 Februari 2025.': {
      id: 'Workshop desain web di Aula STMIK Antar Bangsa, 1 Februari 2025.',
      en: 'Web design workshop at the STMIK Antar Bangsa Hall, 1 February 2025.'
    },
    'Seminar Internasional': { id: 'Seminar Internasional', en: 'International Seminar' },
    'Seminar internasional tentang transformasi digital dalam perspektif komunikasi Islam, ekonomi, hukum, dan pendidikan global.': {
      id: 'Seminar internasional tentang transformasi digital dalam perspektif komunikasi Islam, ekonomi, hukum, dan pendidikan global.',
      en: 'International seminar on digital transformation from the perspectives of Islamic communication, economics, law, and global education.'
    },
    'Pengabdian Masyarakat': { id: 'Pengabdian Masyarakat', en: 'Community Service' },
    'Tim pendukung kegiatan pengabdian masyarakat — penguatan keterampilan digital siswa lewat media pembelajaran interaktif berbasis Microsoft PowerPoint, 28 Januari 2026.': {
      id: 'Tim pendukung kegiatan pengabdian masyarakat — penguatan keterampilan digital siswa lewat media pembelajaran interaktif berbasis Microsoft PowerPoint, 28 Januari 2026.',
      en: 'Supporting team for a community service program — strengthening students’ digital skills through interactive Microsoft PowerPoint learning media, 28 January 2026.'
    },
    'Seminar Karier': { id: 'Seminar Karier', en: 'Career Seminar' },
    'IT Career Development — Membangun Karier IT yang Sukses di Era Digital': {
      id: 'IT Career Development — Membangun Karier IT yang Sukses di Era Digital',
      en: 'IT Career Development — Building a Successful IT Career in the Digital Era'
    },
    'Seminar karier yang diselenggarakan STMIK Antar Bangsa, 21 Juni 2025.': {
      id: 'Seminar karier yang diselenggarakan STMIK Antar Bangsa, 21 Juni 2025.',
      en: 'Career seminar hosted by STMIK Antar Bangsa, 21 June 2025.'
    },
    'Pelatihan Relawan': { id: 'Pelatihan Relawan', en: 'Volunteer Training' },
    'Laznas PPPA Daarul Qur’an — pelatihan relawan siaga bencana, 28–29 Desember 2024 di Bogor, Jawa Barat.': {
      id: 'Laznas PPPA Daarul Qur’an — pelatihan relawan siaga bencana, 28–29 Desember 2024 di Bogor, Jawa Barat.',
      en: 'Laznas PPPA Daarul Qur’an — disaster preparedness volunteer training, 28–29 December 2024 in Bogor, West Java.'
    },
    'Pelatihan Kepemimpinan': { id: 'Pelatihan Kepemimpinan', en: 'Leadership Training' },
    'Abang Camp Batch 4 — Membangun Kepemimpinan Melalui Tantangan': {
      id: 'Abang Camp Batch 4 — Membangun Kepemimpinan Melalui Tantangan',
      en: 'Abang Camp Batch 4 — Building Leadership Through Challenges'
    },
    'Diselenggarakan STMIK Antar Bangsa, 4–6 Oktober 2024 di Karawang.': {
      id: 'Diselenggarakan STMIK Antar Bangsa, 4–6 Oktober 2024 di Karawang.',
      en: 'Hosted by STMIK Antar Bangsa, 4–6 October 2024 in Karawang.'
    },
    'Ijazah Keilmuan': { id: 'Ijazah Keilmuan', en: 'Academic Certificate' },
    'Dar al-Fatwa — Dewan Islam Tertinggi Australia. Ijazah atas kegiatan menyimak dan mempelajari kitab karya Syekh Ahmad bin Muhammad Ad-Dardir, disertai hadis Musalsal bil Mahabbah.': {
      id: 'Dar al-Fatwa — Dewan Islam Tertinggi Australia. Ijazah atas kegiatan menyimak dan mempelajari kitab karya Syekh Ahmad bin Muhammad Ad-Dardir, disertai hadis Musalsal bil Mahabbah.',
      en: 'Dar al-Fatwa — Australian Supreme Islamic Council. Certificate for attending and studying a work by Sheikh Ahmad bin Muhammad Ad-Dardir, accompanied by the hadith Musalsal bil Mahabbah.'
    },
    'Hubungi saya': { id: 'Hubungi saya', en: 'Get in touch' },
    'Get in touch': { id: 'Hubungi saya', en: 'Get in touch' },
    'Home': { id: 'Beranda', en: 'Home' },

    'Kontak / 03': { id: 'Kontak / 03', en: 'Contact / 03' },
    'Mari bekerja': { id: 'Mari bekerja', en: 'Let’s work' },
    'sama.': { id: 'sama.', en: 'together.' },
    'Lokasi': { id: 'Lokasi', en: 'Location' },
    'Versi': { id: 'Versi', en: 'Version' },
    '2026 © Edition': { id: '2026 © Edisi', en: '2026 © Edition' }
  };

  var pageMeta = {
    index: {
      id: {
        title: 'FAISAL AKBAR. — Kreator Digital & Desainer Web',
        description: 'FAISAL AKBAR. — Kreator Digital & Desainer Web. Menjelajahi teknologi, desain digital, dan pengalaman web yang bermakna.'
      },
      en: {
        title: 'FAISAL AKBAR. — Digital Creator & Web Designer',
        description: 'FAISAL AKBAR. — Digital Creator & Web Designer. Exploring technology, digital design, and meaningful web experiences.'
      }
    },
    work: {
      id: {
        title: 'Karya — FAISAL AKBAR.',
        description: 'Karya FAISAL AKBAR. — proyek desain antarmuka, pengalaman digital, dan pengembangan web.'
      },
      en: {
        title: 'Work — FAISAL AKBAR.',
        description: 'Work by FAISAL AKBAR. — interface design, digital experience, and web development projects.'
      }
    },
    about: {
      id: {
        title: 'Tentang — FAISAL AKBAR.',
        description: 'Tentang FAISAL AKBAR. — mahasiswa Sistem Informasi dari Riau yang tertarik pada UI/UX dan pengembangan web.'
      },
      en: {
        title: 'About — FAISAL AKBAR.',
        description: 'About FAISAL AKBAR. — an Information Systems student from Riau interested in UI/UX and web development.'
      }
    },
    contact: {
      id: {
        title: 'Kontak — FAISAL AKBAR.',
        description: 'Kontak FAISAL AKBAR. — email, Instagram, dan Dribbble untuk berkolaborasi.'
      },
      en: {
        title: 'Contact — FAISAL AKBAR.',
        description: 'Contact FAISAL AKBAR. — email, Instagram, and Dribbble for collaborations.'
      }
    }
  };

  function applyLanguage() {
    document.documentElement.lang = language;

    var file = location.pathname.split('/').pop() || 'index.html';
    var pageKey = file.replace(/\.html$/, '') || 'index';
    var info = pageMeta[pageKey];
    if (info && info[language]) {
      document.title = info[language].title;
      var description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute('content', info[language].description);
    }

    function translateNode(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var original = child.textContent.trim();
          var key = original.replace(/\s+/g, ' ');
          var entry = copy[key];
          if (entry && entry[language] != null && key !== entry[language]) {
            child.textContent = child.textContent.replace(original, entry[language]);
          }
        } else if (
          child.nodeType === 1 &&
          !/^(SCRIPT|STYLE|SVG)$/.test(child.nodeName)
        ) {
          translateNode(child);
        }
      });
    }

    translateNode(document.body);

    ['aria-label', 'alt'].forEach(function (attribute) {
      document.querySelectorAll('[' + attribute + ']').forEach(function (element) {
        var key = element.getAttribute(attribute).trim();
        var entry = copy[key];
        if (entry && entry[language] != null) {
          element.setAttribute(attribute, entry[language]);
        }
      });
    });

    document.querySelectorAll('[data-lang-set]').forEach(function (button) {
      button.setAttribute(
        'aria-pressed',
        String(button.getAttribute('data-lang-set') === language)
      );
    });
  }

  function createLanguageSwitch() {
    var group = document.createElement('div');
    group.className = 'lang-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', copy['Bahasa'][language]);

    ['id', 'en'].forEach(function (code) {
      var button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-lang-set', code);
      button.setAttribute('aria-label', code === 'id' ? 'Bahasa Indonesia' : 'English');
      button.textContent = code.toUpperCase();
      group.appendChild(button);
    });

    return group;
  }

  document.querySelectorAll('.nav').forEach(function (nav) {
    nav.appendChild(createLanguageSwitch());
  });

  document.querySelectorAll('.menu__panel').forEach(function (panel) {
    var wrapper = document.createElement('div');
    wrapper.className = 'menu__lang';
    wrapper.appendChild(createLanguageSwitch());
    var socials = panel.querySelector('.menu__socials');
    if (socials) panel.insertBefore(wrapper, socials);
    else panel.appendChild(wrapper);
  });

  document.addEventListener('click', function (event) {
    if (!event.target || !event.target.closest) return;
    var button = event.target.closest('[data-lang-set]');
    if (!button) return;
    var next = button.getAttribute('data-lang-set');
    if (next === language) return;
    saveLanguage(next);
    location.reload();
  });

  applyLanguage();

  /* ---------- Konten dari dashboard (data/content.js) ---------- */

  var siteData = window.PORTFOLIO_DATA;

  function pick(value) {
    if (value && typeof value === 'object') {
      return value[language] || value.en || value.id || '';
    }
    return value == null ? '' : String(value);
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function number(index) {
    return String(index + 1).padStart(2, '0');
  }

  function renderWorkData() {
    var items = siteData && siteData.work;
    var list = document.querySelector('.work-list');
    if (!items || !items.length || !list) return;

    var first = items[0];
    var intro = document.querySelector('.page__intro');
    if (intro && first.description) intro.textContent = pick(first.description);

    var rows = document.createDocumentFragment();
    items.forEach(function (item, index) {
      var row = makeEl('a', 'work-row');
      row.href = item.url || '#';
      row.target = '_blank';
      row.rel = 'noopener noreferrer';
      row.setAttribute('data-index', String(index));
      row.setAttribute(
        'aria-label',
        language === 'id'
          ? 'Buka ' + (item.name || 'karya') + ' di tab baru'
          : 'Open ' + (item.name || 'project') + ' in a new tab'
      );
      row.appendChild(makeEl('span', 'work-row__index', number(index)));
      row.appendChild(makeEl('h2', 'work-row__name', item.name || ''));
      row.appendChild(makeEl('span', 'work-row__tag', pick(item.category)));
      rows.appendChild(row);
    });
    list.replaceChildren(rows);

    var stack = document.querySelector('.work-preview__stack');
    if (stack) {
      var slides = document.createDocumentFragment();
      items.forEach(function (item, index) {
        var slide = makeEl('div', 'work-preview__slide');
        if (item.image) {
          var image = makeEl('img');
          image.src = item.image;
          image.alt = '';
          slide.appendChild(image);
        }
        slide.appendChild(
          makeEl('span', '', number(index) + ' / ' + (language === 'id' ? 'Karya' : 'Work'))
        );
        slide.appendChild(makeEl('strong', '', item.name || ''));
        slides.appendChild(slide);
      });
      stack.replaceChildren(slides);
    }

    var revealLink = document.querySelector('.work-reveal__image');
    if (revealLink) {
      revealLink.href = first.url || '#';
      var revealImage = revealLink.querySelector('img');
      if (revealImage) {
        if (first.image) revealImage.src = first.image;
        revealImage.alt = language === 'id'
          ? 'Tampilan situs ' + (first.name || 'karya')
          : 'Preview of ' + (first.name || 'project');
      }
    }
  }

  function renderSkillsData() {
    var items = siteData && siteData.skills;
    var block = document.querySelector('.about-block--skills');
    if (!items || !items.length || !block) return;
    var list = block.querySelector('ul');
    if (!list) return;

    var rows = document.createDocumentFragment();
    items.forEach(function (item, index) {
      var row = makeEl('li');
      row.appendChild(makeEl('span', '', number(index)));
      var copy = makeEl('div');
      copy.appendChild(makeEl('strong', '', pick(item.title)));
      copy.appendChild(makeEl('small', '', pick(item.details)));
      row.appendChild(copy);
      rows.appendChild(row);
    });
    list.replaceChildren(rows);
  }

  function renderAwardsData() {
    var items = siteData && siteData.awards;
    var list = document.querySelector('.awards__list');
    if (!items || !items.length || !list) return;

    var rows = document.createDocumentFragment();
    items.forEach(function (item, index) {
      var row = makeEl('li', 'awards__item');
      row.appendChild(makeEl('span', 'awards__index', number(index)));
      var copy = makeEl('div');
      copy.appendChild(makeEl('p', 'awards__type', pick(item.type)));
      copy.appendChild(makeEl('h2', 'awards__title', pick(item.title)));
      copy.appendChild(makeEl('p', 'awards__desc', pick(item.desc)));
      row.appendChild(copy);
      rows.appendChild(row);
    });
    list.replaceChildren(rows);
  }

  renderWorkData();
  renderSkillsData();
  renderAwardsData();

  /* ---------- Preloader: salam berganti bahasa + lengkung ---------- */

  var preloader = document.querySelector('.preloader');

  if (preloader && !reduced) {
    var word = preloader.querySelector('.preloader__word');
    var curve = preloader.querySelector('.preloader__curve path');
    var words = language === 'id'
      ? ['Halo', 'Bonjour', 'Ciao', 'Hola', 'こんにちは', 'Olá', 'Hallå', 'سلام']
      : ['Hello', 'Halo', 'Bonjour', 'Ciao', 'Hola', 'こんにちは', 'Olá', 'Hallå'];
    var index = 0;
    var finished = false;
    var wordTimer;
    var doneTimer;
    var started = performance.now();

    document.body.classList.add('is-preloading');
    word.textContent = words[index];
    word.classList.add('is-in');

    function finishPreloader() {
      if (finished) return;
      finished = true;
      clearInterval(wordTimer);
      clearTimeout(doneTimer);
      word.classList.remove('is-in');
      preloader.classList.add('is-done');
      document.body.classList.remove('is-preloading');
      setTimeout(function () { preloader.hidden = true; }, 1100);
    }

    wordTimer = setInterval(function () {
      word.classList.remove('is-in');
      setTimeout(function () {
        if (finished) return;
        index = (index + 1) % words.length;
        word.textContent = words[index];
        word.classList.add('is-in');
      }, 110);
    }, 420);

    doneTimer = setTimeout(finishPreloader, words.length * 420);

    function morphCurve(now) {
      if (finished) return;
      var t = (now - started) / 1000;
      var edge = 22 + Math.sin(t * 2.1) * 7;
      var bend = 84 + Math.cos(t * 1.7) * 20;
      curve.setAttribute(
        'd',
        'M0 0 H100 V' + edge.toFixed(1) + ' Q50 ' + bend.toFixed(1) +
          ' 0 ' + edge.toFixed(1) + ' Z'
      );
      requestAnimationFrame(morphCurve);
    }

    requestAnimationFrame(morphCurve);
  } else if (preloader) {
    preloader.hidden = true;
  }

  requestAnimationFrame(function () {
    document.body.classList.add('is-ready');
  });

  /* ---------- Smooth anchor ---------- */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function observeOnce(nodes, className) {
    if (!nodes.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (node) { node.classList.add(className); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(className);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    nodes.forEach(function (node) { observer.observe(node); });
  }

  observeOnce(reveals, 'is-visible');

  /* ---------- Word-by-word reveal ---------- */

  var wordBlocks = Array.prototype.slice.call(document.querySelectorAll('[data-words]'));

  wordBlocks.forEach(function (block) {
    var count = 0;

    function wrapText(textNode, parent) {
      var parts = textNode.textContent.split(/(\s+)/);
      var fragment = document.createDocumentFragment();

      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(' '));
          return;
        }
        var outer = document.createElement('span');
        outer.className = 'word';
        var inner = document.createElement('span');
        inner.className = 'word__inner';
        inner.textContent = part;
        inner.style.setProperty('--i', count++);
        outer.appendChild(inner);
        fragment.appendChild(outer);
      });

      parent.replaceChild(fragment, textNode);
    }

    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          wrapText(child, node);
        } else if (
          child.nodeType === 1 &&
          !/^(BR|SCRIPT|STYLE|SVG)$/.test(child.nodeName)
        ) {
          walk(child);
        }
      });
    }

    walk(block);
  });

  observeOnce(wordBlocks, 'is-in');

  /* ---------- Velocity marquee ---------- */

  var track = document.querySelector('.display__track');

  if (track && !reduced) {
    var group = track.querySelector('.display__group');
    var groupWidth = 1;
    var x = 0;
    var boost = 0;
    var lastFrame = performance.now();
    var lastScroll = window.scrollY;
    var baseSpeed = 92; // px per second — sama seperti marquee 28s sebelumnya

    function measure() {
      groupWidth = group.getBoundingClientRect().width || 1;
    }

    function addVelocity(delta) {
      if (!delta) return;
      boost = Math.max(-60, Math.min(520, boost + delta * 0.42));
    }

    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    window.addEventListener('wheel', function (event) {
      addVelocity(event.deltaY);
    }, { passive: true });

    window.addEventListener('scroll', function () {
      addVelocity((window.scrollY - lastScroll) * 1.1);
      lastScroll = window.scrollY;
    }, { passive: true });

    function marqueeFrame(now) {
      var dt = Math.min(50, now - lastFrame);
      lastFrame = now;

      var speed = Math.max(24, Math.min(540, baseSpeed + boost));
      boost *= Math.pow(0.93, dt / 16.67);
      if (Math.abs(boost) < 0.4) boost = 0;

      x -= speed * dt / 1000;
      if (x <= -groupWidth) x += groupWidth;

      track.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
      requestAnimationFrame(marqueeFrame);
    }

    requestAnimationFrame(marqueeFrame);
  }

  /* ---------- Work list: hover di desktop, ketuk di HP ---------- */

  var list = document.querySelector('.work-list');
  var preview = document.querySelector('.work-preview');
  var reveal = document.querySelector('.work-reveal');
  var workRows = list ? Array.prototype.slice.call(list.querySelectorAll('.work-row')) : [];

  if (
    list && preview && !reduced &&
    finePointer && window.matchMedia('(min-width: 721px)').matches
  ) {
    var stack = preview.querySelector('.work-preview__stack');
    var rows = Array.prototype.slice.call(list.querySelectorAll('.work-row'));

    list.addEventListener('mousemove', function (event) {
      preview.style.left = event.clientX + 'px';
      preview.style.top = event.clientY + 'px';
    });

    function activate(index) {
      preview.classList.add('is-active');
      if (stack) stack.style.transform = 'translateY(-' + index * 100 + '%)';
    }

    function deactivate() {
      preview.classList.remove('is-active');
    }

    rows.forEach(function (row, index) {
      row.addEventListener('mouseenter', function () { activate(index); });
      row.addEventListener('focus', function () {
        var box = row.getBoundingClientRect();
        preview.style.left = box.left + box.width * 0.5 + 'px';
        preview.style.top = box.top + box.height * 0.5 + 'px';
        activate(index);
      });
      row.addEventListener('blur', deactivate);
    });

    list.addEventListener('mouseleave', deactivate);
  }

  if (reveal && workRows.length && window.matchMedia('(max-width: 720px)').matches) {
    var revealBackdrop = reveal.querySelector('.work-reveal__backdrop');
    var revealImage = reveal.querySelector('.work-reveal__image');

    function openReveal(event, row) {
      if (
        event && (
          event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0
        )
      ) return;
      if (event) event.preventDefault();

      var item = siteData && siteData.work
        ? siteData.work[Number(row.getAttribute('data-index')) || 0]
        : null;
      if (item && revealImage) {
        revealImage.href = item.url || '#';
        var image = revealImage.querySelector('img');
        if (image && item.image) image.src = item.image;
      }

      reveal.classList.add('is-open');
      reveal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('reveal-open');
    }

    function closeReveal() {
      reveal.classList.remove('is-open');
      reveal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('reveal-open');
    }

    workRows.forEach(function (row) {
      row.addEventListener('click', function (event) { openReveal(event, row); });
    });
    revealBackdrop.addEventListener('click', closeReveal);
    revealImage.addEventListener('click', function () {
      window.setTimeout(closeReveal, 300);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeReveal();
    });
  }

  /* ---------- Offcanvas menu ---------- */

  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('.menu');

  if (toggle && menu) {
    var backdrop = menu.querySelector('.menu__backdrop');

    function setMenu(open) {
      menu.classList.toggle('is-open', open);
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);
    }

    toggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('is-open'));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    if (backdrop) backdrop.addEventListener('click', function () { setMenu(false); });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Parallax ringan (bukan foto) ---------- */

  var ghosts = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));

  if (ghosts.length && !reduced) {
    var pending = false;

    function updateParallax() {
      ghosts.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.06;
        el.style.transform = 'translate3d(0, ' + (window.scrollY * speed).toFixed(1) + 'px, 0)';
      });
      pending = false;
    }

    window.addEventListener('scroll', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(updateParallax);
    }, { passive: true });

    updateParallax();
  }

  /* ---------- Nav: teks bergulir + transisi keluar saat klik ---------- */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a, .menu__nav a')
  );

  navLinks.forEach(function (link) {
    var icon = link.querySelector('.nav-icon');
    var label = link.textContent.trim();
    if (!label) return;

    var roll = document.createElement('span');
    roll.className = 'nav__roll';

    var front = document.createElement('span');
    front.textContent = label;

    var back = document.createElement('span');
    back.setAttribute('aria-hidden', 'true');
    back.textContent = label;

    roll.appendChild(front);
    roll.appendChild(back);
    link.textContent = '';
    if (icon) link.appendChild(icon);
    link.appendChild(roll);

    link.addEventListener('click', function (event) {
      if (
        reduced ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      ) return;

      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;

      event.preventDefault();
      document.body.classList.add('is-leaving');
      window.setTimeout(function () { window.location.href = href; }, 280);
    });
  });

  /* ---------- Nav: penanda bagian yang sedang dibaca ---------- */

  var sectionIds = ['home', 'work', 'about', 'contact'];
  var linksBySection = {};

  document.querySelectorAll(
    '.nav__links a[href^="#"], .menu__nav a[href^="#"]'
  ).forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    if (sectionIds.indexOf(id) === -1) return;
    (linksBySection[id] = linksBySection[id] || []).push(link);
  });

  function markSection(id) {
    sectionIds.forEach(function (key) {
      (linksBySection[key] || []).forEach(function (link) {
        if (key === id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }

  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markSection(entry.target.id);
        });
      },
      { rootMargin: '-18% 0px -72% 0px', threshold: 0 }
    );

    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  markSection('home');
})();
