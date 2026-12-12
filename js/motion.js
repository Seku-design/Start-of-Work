/*
 * Seku Portfolio — анімації цифр і шкал.
 * Цифри (.cnt[data-to]) рахуються від 0 до значення, коли їх видно на екрані.
 * Шкали (.fl) анімуються через CSS-клас .in на батьківському .rv (див. style.css).
 * Без JS або при prefers-reduced-motion показується одразу фінальне значення.
 */
(function () {
    'use strict';
    var d = document;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var els = Array.prototype.slice.call(d.querySelectorAll('.cnt[data-to]'));
    if (!els.length) return;

    function ease(t) { return 1 - Math.pow(1 - t, 3); }

    function render(el, value) {
        var suf = el.getAttribute('data-suf') || '';
        var pre = el.getAttribute('data-pre') || '';
        el.textContent = pre + Math.round(value) + suf;
    }

    function run(el) {
        var to = parseFloat(el.getAttribute('data-to')) || 0;
        if (reduce) { render(el, to); return; }
        var dur = parseInt(el.getAttribute('data-dur'), 10) || 1400;
        var t0 = null;
        function step(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min((ts - t0) / dur, 1);
            render(el, to * ease(p));
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    // стартове значення: 0, щоб не було стрибка з «85%» на «0%»
    els.forEach(function (el) {
        el.setAttribute('data-counted', '0');
        if (!reduce) render(el, 0);
    });

    if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) { render(el, parseFloat(el.getAttribute('data-to')) || 0); });
        return;
    }

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            var el = e.target;
            if (el.getAttribute('data-counted') === '1') return;
            el.setAttribute('data-counted', '1');
            run(el);
            io.unobserve(el);
        });
    }, { threshold: 0.5 });

    els.forEach(function (el) { io.observe(el); });
})();

/*
 * Свайп для лайтбокса (спільний для index.html і creo.html).
 * window.SekuSwipe(el, onNext, onPrev, isZoomed)
 * - горизонтальний свайп > 40px і домінує над вертикальним -> next/prev
 * - якщо фото збільшене (isZoomed() === true) свайп вимкнено, щоб не заважати перетягуванню
 * - жести, що починаються в смузі мініатюр (.lb-th), ігноруються
 */
window.SekuSwipe = function (el, onNext, onPrev, isZoomed) {
    if (!el) return;
    var x0 = 0, y0 = 0, t0 = 0, active = false;
    el.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1 || (isZoomed && isZoomed()) || (e.target.closest && e.target.closest('.lb-th'))) { active = false; return; }
        active = true;
        x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
        if (active && e.touches.length > 1) active = false;
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
        if (!active) return;
        active = false;
        var t = e.changedTouches[0];
        var dx = t.clientX - x0, dy = t.clientY - y0;
        var fast = Date.now() - t0 < 600;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && (fast || Math.abs(dx) > 90)) {
            if (dx < 0) onNext(); else onPrev();
        }
    }, { passive: true });
    el.addEventListener('touchcancel', function () { active = false; }, { passive: true });
};
