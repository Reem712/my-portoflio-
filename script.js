/* ═══════════════════════════════════════════════════
   script.js — Reem Portfolio 2026
═══════════════════════════════════════════════════ */
(function () {

  /* ── HELPERS ─────────────────────────────────── */
  function $(s)  { return document.querySelector(s);  }
  function $$(s) { return document.querySelectorAll(s); }

  /* ════════════════════════════════════════════════
     EMAILJS INIT
  ════════════════════════════════════════════════ */
  if (typeof emailjs !== 'undefined') {
    emailjs.init('lTjZoySENk8r4b7GL');
  }

  /* ════════════════════════════════════════════════
     LOADER
  ════════════════════════════════════════════════ */
  var loader = $('#loader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (loader) loader.classList.add('done');
    }, 900);
  });

  /* ════════════════════════════════════════════════
     SCROLL PROGRESS BAR
  ════════════════════════════════════════════════ */
  var progressBar = $('#scroll-progress');
  var navbar      = $('#navbar');

  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    var total    = document.body.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (scrolled / total * 100) + '%';
    if (navbar) navbar.classList.toggle('scrolled', scrolled > 20);
  }, { passive: true });

  /* ════════════════════════════════════════════════
     LANGUAGE
  ════════════════════════════════════════════════ */
  var currentLang = localStorage.getItem('lang') || 'en';
  var htmlEl = document.documentElement;

  function applyLanguage(lang) {
    var isAr = lang === 'ar';
    htmlEl.setAttribute('lang', isAr ? 'ar' : 'en');
    htmlEl.setAttribute('dir',  isAr ? 'rtl' : 'ltr');

    var label = $('#lang-label');
    if (label) label.textContent = isAr ? 'EN' : 'AR';

    $$('[data-en]').forEach(function (el) {
      var text = el.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (!text) return;
      var hasChildEl = false;
      el.childNodes.forEach(function (n) { if (n.nodeType === 1) hasChildEl = true; });
      if (hasChildEl) {
        el.childNodes.forEach(function (n) {
          if (n.nodeType === 3 && n.textContent.trim()) n.textContent = text;
        });
      } else {
        el.textContent = text;
      }
    });

    $$('[data-placeholder-en]').forEach(function (el) {
      el.placeholder = el.getAttribute(isAr ? 'data-placeholder-ar' : 'data-placeholder-en');
    });

    updateTypingPhrases(isAr);
  }

  var langBtn = $('#lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('lang', currentLang);
      applyLanguage(currentLang);
    });
  }
  applyLanguage(currentLang);

  /* ════════════════════════════════════════════════
     THEME
  ════════════════════════════════════════════════ */
  var themeBtn   = $('#theme-toggle');
  var savedTheme = localStorage.getItem('theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  setThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      setThemeIcon(next);
    });
  }
  function setThemeIcon(t) {
    if (!themeBtn) return;
    themeBtn.innerHTML = t === 'dark'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }

  /* ════════════════════════════════════════════════
     BURGER MENU
  ════════════════════════════════════════════════ */
  var burger  = $('#burger');
  var navList = $('#nav-links');
  var overlay = $('#mobile-overlay');

  function toggleMenu(open) {
    if (!burger || !navList || !overlay) return;
    burger.classList.toggle('open', open);
    navList.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burger)  burger.addEventListener('click', function () { toggleMenu(!navList.classList.contains('open')); });
  if (overlay) overlay.addEventListener('click', function () { toggleMenu(false); });
  $$('.nav-item').forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });
  window.addEventListener('resize', function () { if (window.innerWidth > 768) toggleMenu(false); });

  /* ════════════════════════════════════════════════
     TYPING EFFECT
  ════════════════════════════════════════════════ */
  var typingEl   = $('#typing-text');
  var phrasesEN  = ['Full-Stack Developer', 'UI/UX Designer', 'React Enthusiast', 'Mobile App Builder', 'Problem Solver'];
  var phrasesAR  = ['مطورة Full-Stack', 'مصممة UI/UX', 'مهتمة بـ React', 'مطورة تطبيقات موبايل', 'حلّالة مشكلات'];
  var phrases    = currentLang === 'ar' ? phrasesAR : phrasesEN;
  var pIdx = 0, cIdx = 0, isDeleting = false, tTimer;

  function typeLoop() {
    if (!typingEl) return;
    var cur = phrases[pIdx];
    typingEl.textContent = isDeleting ? cur.slice(0, cIdx--) : cur.slice(0, cIdx++);
    var speed = isDeleting ? 42 : 78;
    if (!isDeleting && cIdx > cur.length)  { speed = 1800; isDeleting = true; }
    else if (isDeleting && cIdx < 0)       { isDeleting = false; pIdx = (pIdx + 1) % phrases.length; speed = 350; }
    tTimer = setTimeout(typeLoop, speed);
  }
  setTimeout(typeLoop, 1200);

  function updateTypingPhrases(isAr) {
    clearTimeout(tTimer);
    phrases = isAr ? phrasesAR : phrasesEN;
    pIdx = 0; cIdx = 0; isDeleting = false;
    if (typingEl) typingEl.textContent = '';
    setTimeout(typeLoop, 50);
  }

  /* ════════════════════════════════════════════════
     COUNT-UP STATS
  ════════════════════════════════════════════════ */
  function countUp(el) {
    var target = +el.getAttribute('data-target');
    var duration = 1400;
    var start = performance.now();
    function step(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      var ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var statsObserved = false;
  var statsObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !statsObserved) {
        statsObserved = true;
        $$('.stat-n').forEach(countUp);
      }
    });
  }, { threshold: 0.5 });

  var statsEl = $('.about-stats');
  if (statsEl) statsObs.observe(statsEl);

  /* ════════════════════════════════════════════════
     REVEAL ON SCROLL
  ════════════════════════════════════════════════ */
  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e, i) {
      if (e.isIntersecting) {
        var delay = e.target.classList.contains('reveal-stagger') ? (i % 4) * 90 : 0;
        setTimeout(function () { e.target.classList.add('visible'); }, delay);
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal, .reveal-stagger').forEach(function (el) { revObs.observe(el); });

  /* ════════════════════════════════════════════════
     ACTIVE NAV LINK
  ════════════════════════════════════════════════ */
  var sections = $$('section[id], header[id]');
  var navLinks = $$('.nav-links a');

  var navObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        var active = $('.nav-links a[href="#' + e.target.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(function (s) { navObs.observe(s); });

  /* ════════════════════════════════════════════════
     CV UPLOAD
  ════════════════════════════════════════════════ */
  var cvUpload = $('#cv-upload');
  var cvBtn    = $('#cv-btn');

  if (cvUpload && cvBtn) {
    cvUpload.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var url = URL.createObjectURL(file);
      cvBtn.href = url; cvBtn.download = file.name;
      var orig = cvBtn.innerHTML;
      cvBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>' + (currentLang === 'ar' ? 'جاهز!' : 'Ready!') + '</span>';
      setTimeout(function () { cvBtn.innerHTML = orig; }, 2500);
    });
  }

  /* ════════════════════════════════════════════════
     CONTACT FORM — EmailJS
  ════════════════════════════════════════════════ */
  var form    = $('#contact-form');
  var formOk  = $('#form-success');
  var formErr = $('#form-error');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = $('#send-btn');
      if (!btn) return;

      // Reset feedback
      if (formOk)  formOk.style.display  = 'none';
      if (formErr) formErr.style.display = 'none';

      // Loading state
      var origHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> '
        + (currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...');
      btn.disabled = true;
      btn.style.opacity = '.72';

      if (typeof emailjs === 'undefined') {
        // Fallback if emailjs not loaded
        setTimeout(function () {
          btn.innerHTML = origHTML; btn.disabled = false; btn.style.opacity = '1';
          if (formErr) { formErr.style.display = 'flex'; }
        }, 800);
        return;
      }

      emailjs.sendForm('service_qiuu8bl', 'template_5hz7iah', form)
        .then(function () {
          btn.innerHTML = origHTML; btn.disabled = false; btn.style.opacity = '1';
          if (formOk) {
            formOk.style.display = 'flex';
            setTimeout(function () { formOk.style.display = 'none'; }, 5000);
          }
          form.reset();
        }, function () {
          btn.innerHTML = origHTML; btn.disabled = false; btn.style.opacity = '1';
          if (formErr) {
            formErr.style.display = 'flex';
            setTimeout(function () { formErr.style.display = 'none'; }, 5000);
          }
        });
    });
  }

  /* ════════════════════════════════════════════════
     SPOTLIGHT EFFECT ON PROJECT CARDS
  ════════════════════════════════════════════════ */
  $$('.proj-card').forEach(function (card) {
    // Inject spotlight div
    var spotlight = document.createElement('div');
    spotlight.className = 'proj-spotlight';
    card.appendChild(spotlight);

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%';
      var y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
      card.style.setProperty('--mx', x);
      card.style.setProperty('--my', y);
    });
  });

  /* ════════════════════════════════════════════════
     MAGNETIC BUTTONS
  ════════════════════════════════════════════════ */
  $$('.btn-primary, .btn-ghost, .btn-outline').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var cx   = rect.left + rect.width  / 2;
      var cy   = rect.top  + rect.height / 2;
      var dx   = (e.clientX - cx) * 0.28;
      var dy   = (e.clientY - cy) * 0.28;
      btn.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) translateY(-3px)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });

  /* ════════════════════════════════════════════════
     BACK TO TOP
  ════════════════════════════════════════════════ */
  var backTop = $('.back-top');
  if (backTop) {
    backTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})();