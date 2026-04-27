/* =====================================================
   script.js  — Reem Portfolio  ✅ Fixed Version
===================================================== */

// ══════════════════════════════════════════════════════
// الـ script في آخر الـ body فمش محتاجين DOMContentLoaded
// بس هنحطه عشان نضمن في أي حالة
// ══════════════════════════════════════════════════════

(function () {

    // ── HELPERS ───────────────────────────────────────
    function $(sel) { return document.querySelector(sel); }
    function $$(sel) { return document.querySelectorAll(sel); }

    // ── LANGUAGE ──────────────────────────────────────
    var currentLang = localStorage.getItem('lang') || 'en';
    var htmlEl = document.documentElement;

    function applyLanguage(lang) {
        var isAr = lang === 'ar';

        htmlEl.setAttribute('lang', isAr ? 'ar' : 'en');
        htmlEl.setAttribute('dir',  isAr ? 'rtl' : 'ltr');

        var label = document.getElementById('lang-label');
        if (label) label.textContent = isAr ? 'EN' : 'AR';

        // ✅ بنغير النص بس من غير ما نمسح الـ icons
        $$('[data-en]').forEach(function (el) {
            var text = el.getAttribute(isAr ? 'data-ar' : 'data-en');
            if (!text) return;

            // فحص لو في child elements (icons وغيرها)
            var hasChildEl = false;
            el.childNodes.forEach(function (node) {
                if (node.nodeType === 1) hasChildEl = true; // ELEMENT_NODE = 1
            });

            if (hasChildEl) {
                // غير الـ text nodes بس
                el.childNodes.forEach(function (node) {
                    if (node.nodeType === 3 && node.textContent.trim() !== '') { // TEXT_NODE = 3
                        node.textContent = text;
                    }
                });
            } else {
                el.textContent = text;
            }
        });

        // placeholders
        $$('[data-placeholder-en]').forEach(function (el) {
            el.placeholder = el.getAttribute(isAr ? 'data-placeholder-ar' : 'data-placeholder-en');
        });

        // typing
        updateTypingPhrases(isAr);
    }

    var langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', function () {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('lang', currentLang);
            applyLanguage(currentLang);
        });
    }

    // تطبيق اللغة عند التحميل
    applyLanguage(currentLang);

    // ── THEME ─────────────────────────────────────────
    var themeBtn = document.getElementById('theme-toggle');
    var savedTheme = localStorage.getItem('theme') || 'dark';

    // ✅ تطبيق الثيم المحفوظ فوراً
    htmlEl.setAttribute('data-theme', savedTheme);
    setThemeIcon(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            var current = htmlEl.getAttribute('data-theme');
            var next = current === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            setThemeIcon(next);
        });
    }

    function setThemeIcon(t) {
        if (!themeBtn) return;
        // ✅ innerHTML آمن هنا — محتوى ثابت فقط
        themeBtn.innerHTML = t === 'dark'
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }

    // ── BURGER MENU ───────────────────────────────────
    var burger  = document.getElementById('burger');
    var navList = document.getElementById('nav-links');
    var overlay = document.getElementById('mobile-overlay');

    function toggleMenu(open) {
        if (!burger || !navList || !overlay) return;
        burger.classList.toggle('open', open);
        navList.classList.toggle('open', open);
        overlay.classList.toggle('show', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (burger) {
        burger.addEventListener('click', function () {
            toggleMenu(!navList.classList.contains('open'));
        });
    }
    if (overlay) overlay.addEventListener('click', function () { toggleMenu(false); });

    $$('.nav-item').forEach(function (link) {
        link.addEventListener('click', function () { toggleMenu(false); });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) toggleMenu(false);
    });

    // ── TYPING EFFECT ─────────────────────────────────
    var typingEl  = document.getElementById('typing-text');
    var phrasesEN = ['Creative Developer', 'UI/UX Designer', 'React Enthusiast', 'Brand Designer', 'Problem Solver'];
    var phrasesAR = ['مطورة مبدعة', 'مصممة UI/UX', 'مهتمة بـ React', 'مصممة هوية بصرية', 'حلّالة مشكلات'];

    var phrases    = currentLang === 'ar' ? phrasesAR : phrasesEN;
    var pIdx       = 0;
    var cIdx       = 0;
    var isDeleting = false;
    var typingTimer;

    function typeLoop() {
        if (!typingEl) return;
        var cur = phrases[pIdx];
        typingEl.textContent = isDeleting ? cur.slice(0, cIdx--) : cur.slice(0, cIdx++);

        var speed = isDeleting ? 46 : 82;
        if (!isDeleting && cIdx > cur.length)   { speed = 1800; isDeleting = true; }
        else if (isDeleting && cIdx < 0)         { isDeleting = false; pIdx = (pIdx + 1) % phrases.length; speed = 360; }

        typingTimer = setTimeout(typeLoop, speed);
    }

    // ✅ ابدأ الـ typing بعد لحظة صغيرة عشان تضمن DOM جاهز
    setTimeout(typeLoop, 100);

    function updateTypingPhrases(isAr) {
        clearTimeout(typingTimer);
        phrases    = isAr ? phrasesAR : phrasesEN;
        pIdx       = 0;
        cIdx       = 0;
        isDeleting = false;
        if (typingEl) typingEl.textContent = '';
        setTimeout(typeLoop, 50);
    }

    // ── CV UPLOAD ─────────────────────────────────────
    var cvUpload = document.getElementById('cv-upload');
    var cvBtn    = document.getElementById('cv-btn');

    if (cvUpload && cvBtn) {
        cvUpload.addEventListener('change', function (e) {
            var file = e.target.files[0];
            if (!file) return;
            var url = URL.createObjectURL(file);
            cvBtn.href     = url;
            cvBtn.download = file.name;

            var origHTML = cvBtn.innerHTML;
            cvBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>'
                + (currentLang === 'ar' ? 'جاهز للتحميل' : 'Ready!') + '</span>';
            setTimeout(function () { cvBtn.innerHTML = origHTML; }, 2500);
        });
    }

    // ── SCROLL ANIMATIONS ─────────────────────────────
    var revObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                e.target.style.opacity   = '1';
                e.target.style.transform = 'translateY(0)';
                revObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });

    $$('.feature-card,.skill-card,.project-card,.service-card,.timeline-item').forEach(function (el) {
        el.style.opacity    = '0';
        el.style.transform  = 'translateY(20px)';
        el.style.transition = 'opacity .5s ease, transform .5s ease';
        revObs.observe(el);
    });

    // ── SKILL BARS ────────────────────────────────────
    var barObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.bar span').forEach(function (b) {
                    b.style.animationPlayState = 'running';
                });
                barObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.35 });

    $$('.skill-card').forEach(function (c) { barObs.observe(c); });

    // ── ACTIVE NAV ────────────────────────────────────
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
    }, { threshold: 0.4 });

    sections.forEach(function (s) { navObs.observe(s); });

    // ── NAVBAR SHADOW ON SCROLL ───────────────────────
    var navbar = $('.navbar');
    window.addEventListener('scroll', function () {
        if (!navbar) return;
        navbar.style.boxShadow = window.scrollY > 20
            ? '0 4px 30px rgba(0,0,0,.25)' : '';
    }, { passive: true });

    // ── BACK TO TOP ───────────────────────────────────
    var backTop = $('.back-top');
    if (backTop) {
        backTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ── CONTACT FORM ──────────────────────────────────
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = document.getElementById('send-btn');
            var msg = document.getElementById('form-success');
            if (!btn || !msg) return;

            btn.innerHTML  = '<i class="fa-solid fa-spinner fa-spin"></i> '
                + (currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...');
            btn.style.opacity = '0.75';
            btn.disabled = true;

            setTimeout(function () {
                btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span '
                    + (currentLang === 'ar' ? 'data-en="Send Message" data-ar="إرسال الرسالة"' : 'data-en="Send Message" data-ar="إرسال الرسالة"')
                    + '>' + (currentLang === 'ar' ? 'إرسال الرسالة' : 'Send Message') + '</span>';
                btn.style.opacity = '1';
                btn.disabled = false;
                msg.style.display = 'flex';
                contactForm.reset();
                setTimeout(function () { msg.style.display = 'none'; }, 4500);
            }, 1400);
        });
    }

})(); // IIFE — كل الكود في scope منفصل