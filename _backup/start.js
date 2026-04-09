(function () {
    const BRICKBASE_USER_KEY = 'brickbaseUser';

    function getUser() {
        try {
            var raw = localStorage.getItem(BRICKBASE_USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function animateHero() {
        var anims = document.querySelectorAll('.start-anim');
        if (!anims.length) return;
        anims.forEach(function (el) {
            var delay = parseInt(el.getAttribute('data-delay') || 0, 10);
            setTimeout(function () {
                el.classList.add('visible');
            }, 200 + delay);
        });
    }

    function initScrollReveal() {
        var sections = document.querySelectorAll('.reveal-section');
        if (!sections.length || !('IntersectionObserver' in window)) {
            sections.forEach(function (s) { s.classList.add('visible'); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        sections.forEach(function (s) { observer.observe(s); });
    }

    function setupGetStarted() {
        var btns = document.querySelectorAll('#btn-get-started, #btn-get-started-2');
        var user = getUser();
        var target = user && user.email ? 'index.html' : 'signup.html';
        btns.forEach(function (btn) {
            if (btn) btn.setAttribute('href', target);
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        animateHero();
        initScrollReveal();
        setupGetStarted();
    });
})();
