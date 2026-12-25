(function () {
    'use strict';

    /* ---- BURGER ---- */
    var burger = document.getElementById('burger');
    var nav    = document.getElementById('mainNav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            burger.classList.toggle('active', isOpen);
            burger.setAttribute('aria-expanded', String(isOpen));
        });

        nav.querySelectorAll('.nav__link').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('open');
                burger.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', function (e) {
            if (!e.target.closest('.header__inner')) {
                nav.classList.remove('open');
                burger.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ---- COUNTER ANIMATION ---- */
    function animateCounter(el) {
        var target = parseInt(el.getAttribute('data-target'), 10);
        var duration = 1800;
        var start = null;

        function step(timestamp) {
            if (!start) start = timestamp;
            var progress = Math.min((timestamp - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString('uk-UA');
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString('uk-UA');
        }

        requestAnimationFrame(step);
    }

    var counters = document.querySelectorAll('.stat__num[data-target]');
    if (counters.length && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (el) { observer.observe(el); });
    } else {
        counters.forEach(function (el) {
            el.textContent = parseInt(el.getAttribute('data-target'), 10).toLocaleString('uk-UA');
        });
    }

    /* ---- FORM VALIDATION ---- */
    var form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (validateForm()) showSuccess();
        });

        form.querySelectorAll('.form__input, .form__textarea').forEach(function (el) {
            el.addEventListener('blur', function () { validateField(el); });
            el.addEventListener('input', function () {
                if (el.classList.contains('error')) validateField(el);
            });
        });
    }

    function validateForm() {
        var valid = true;
        form.querySelectorAll('.form__input, .form__textarea').forEach(function (el) {
            if (!validateField(el)) valid = false;
        });
        return valid;
    }

    function validateField(el) {
        var errorEl = document.getElementById(el.id + 'Error');
        var value   = el.value.trim();
        var msg     = '';

        if (el.required && !value) {
            msg = 'Це поле обов\'язкове';
        } else if (el.type === 'email' && value) {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                msg = 'Введіть коректний email';
            }
        }

        el.classList.toggle('error', !!msg);
        if (errorEl) errorEl.textContent = msg;
        return !msg;
    }

    function showSuccess() {
        var btn  = form.querySelector('.form__submit');
        var orig = btn.textContent;

        btn.textContent      = '✓ Надіслано!';
        btn.disabled         = true;
        btn.style.background = '#27ae60';
        btn.style.color      = '#fff';

        form.reset();
        form.querySelectorAll('.form__error').forEach(function (el) { el.textContent = ''; });
        form.querySelectorAll('.error').forEach(function (el) { el.classList.remove('error'); });

        setTimeout(function () {
            btn.textContent      = orig;
            btn.disabled         = false;
            btn.style.background = '';
            btn.style.color      = '';
        }, 3500);
    }

    /* ---- SCROLL TOP ---- */
    var scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        window.addEventListener('scroll', function () {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
        });
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---- HEADER SHRINK ON SCROLL ---- */
    var header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function () {
            header.style.borderBottomColor = window.scrollY > 60
                ? 'rgba(0, 91, 187, 0.45)'
                : 'rgba(0, 91, 187, 0.28)';
        });
    }

})();
