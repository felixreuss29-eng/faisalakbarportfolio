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

  /* ---------- Preloader: salam berganti bahasa + lengkung ---------- */

  var preloader = document.querySelector('.preloader');

  if (preloader && !reduced) {
    var word = preloader.querySelector('.preloader__word');
    var curve = preloader.querySelector('.preloader__curve path');
    var words = ['Halo', 'Bonjour', 'Ciao', 'Hola', 'こんにちは', 'Olá', 'Hallå', 'سلام'];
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

  /* ---------- Jam lokal Riau (WIB) ---------- */

  var clocks = Array.prototype.slice.call(document.querySelectorAll('[data-clock]'));

  if (clocks.length && window.Intl) {
    var timeFormat = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    function tickClock() {
      var now = new Date();
      var label = timeFormat.format(now).replace('.', ':') + ' WIB';
      clocks.forEach(function (clock) {
        clock.textContent = label;
        clock.setAttribute('datetime', now.toISOString());
      });
    }

    tickClock();
    window.setInterval(tickClock, 30000);
  }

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
  var workRow = list ? list.querySelector('.work-row') : null;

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

  if (reveal && workRow && window.matchMedia('(max-width: 720px)').matches) {
    var revealBackdrop = reveal.querySelector('.work-reveal__backdrop');
    var revealImage = reveal.querySelector('.work-reveal__image');

    function openReveal(event) {
      if (
        event && (
          event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0
        )
      ) return;
      if (event) event.preventDefault();
      reveal.classList.add('is-open');
      reveal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('reveal-open');
    }

    function closeReveal() {
      reveal.classList.remove('is-open');
      reveal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('reveal-open');
    }

    workRow.addEventListener('click', openReveal);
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
