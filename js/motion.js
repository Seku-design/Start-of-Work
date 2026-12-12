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
