(function () {
    var d = document, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function $(s) { return d.getElementById(s); }
    function all(s) { return Array.prototype.slice.call(d.querySelectorAll(s)); }

    var Lk = {
        n: 0, y: 0,
        on: function () {
            if (this.n++ === 0) {
                this.y = window.pageYOffset || 0;
                d.body.style.top = (-this.y) + 'px';
                d.body.classList.add('nos');
            }
        },
        off: function () {
            if (--this.n === 0) {
                d.body.classList.remove('nos');
                d.body.style.top = '';
                var h = d.documentElement;
                h.style.scrollBehavior = 'auto';
                window.scrollTo(0, this.y);
                h.style.scrollBehavior = '';
            }
        }
    };

    d.documentElement.classList.add('js');

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (!e.isIntersecting) return;
                var t = e.target;
                t.classList.add('in');
                io.unobserve(t);
                if (t.classList.contains('rv')) {
                    setTimeout(function () { t.classList.remove('rv'); }, 2600);
                }
            });
        }, { threshold: .12, rootMargin: '0px 0px -4% 0px' });
        all('.rv').forEach(function (el) { io.observe(el); });
    } else {
        all('.rv').forEach(function (el) { el.classList.add('in'); });
    }

    var RATE = 45.2543;
    var devPriceItems = [
        { cat_uk: 'Веб-дизайн · Landing Page', cat_en: 'Web Design · Landing Page', desc_uk: 'Промосторінка 6–7 блоків, адаптив', desc_en: 'Promo page (6–7 blocks), responsive layout', uah: 9900 },
        { cat_uk: 'Веб-дизайн · Корпоративний сайт', cat_en: 'Web Design · Corporate Website', desc_uk: 'Головна + до 5 сторінок', desc_en: 'Home + up to 5 pages', uah: 14000 },
        { cat_uk: 'Веб-дизайн · Інтернет-магазин', cat_en: 'Web Design · E-Commerce UI', desc_uk: 'Каталог, картка товару, кошик, 8+ сторінок', desc_en: 'Catalog, product card, cart, 8+ pages', uah: 18000 },
        { cat_uk: 'Редизайн · Оновлення лендингу', cat_en: 'Redesign · Landing Refresh', desc_uk: 'Структура, візуал, UX (7–10 блоків)', desc_en: 'Structure, visuals, UX (7–10 blocks)', uah: 12000 },
        { cat_uk: 'Редизайн · Сайт / Інтернет-магазин', cat_en: 'Redesign · Website / E-Commerce', desc_uk: 'Оновлення поточного сайту або магазину', desc_en: 'Refresh of existing site or online store', uah: 18000 },
        { cat_uk: 'Розробка · Landing Page / WordPress', cat_en: 'Development · Landing / WordPress', desc_uk: 'Верстка та налаштування на WordPress', desc_en: 'Build & setup on WordPress', uah: 9900 },
        { cat_uk: 'Розробка · Інтернет-магазин', cat_en: 'Development · E-Commerce Store', desc_uk: 'WooCommerce / каталог / кошик / оплата', desc_en: 'WooCommerce / catalog / cart / checkout', uah: 27000 },
        { cat_uk: 'Під ключ · Landing / Сайт / Магазин', cat_en: 'Turnkey · Landing / Site / Store', desc_uk: 'Від концепції та дизайну до запуску', desc_en: 'From concept & design to live launch', uah: 18000 }
    ];

    function fmtUah(n) {
        return 'від ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' грн';
    }
    function fmtUsd(uah) {
        return 'from $' + Math.ceil(uah / RATE);
    }

    function renderPricing(lang) {
        var isEn = lang === 'en';
        var devBody = $('devPriceBody');
        if (!devBody) return;
        devBody.innerHTML = devPriceItems.map(function (it) {
            var title = isEn ? it.cat_en : it.cat_uk;
            var desc = isEn ? it.desc_en : it.desc_uk;
            var cost = isEn ? fmtUsd(it.uah) : fmtUah(it.uah);
            return '<tr><td><b>' + title + '</b><span class="price-sub">' + desc + '</span></td>' +
                '<td><span class="price-val">' + cost + '</span></td></tr>';
        }).join('');
    }

    function setLang(lang) {
        var dict = window.SEKU_I18N || {};
        var t = dict[lang] || dict.uk || {};
        d.documentElement.lang = lang;
        if (t._title) d.title = t._title;

        all('[data-i]').forEach(function (el) {
            var k = el.getAttribute('data-i');
            if (t[k] !== undefined) el.innerHTML = t[k];
        });
        all('[data-ia]').forEach(function (el) {
            var k = el.getAttribute('data-ia');
            if (t[k] !== undefined) el.setAttribute('aria-label', t[k]);
        });
        all('[data-cap-i]').forEach(function (el) {
            var k = el.getAttribute('data-cap-i');
            if (t[k] !== undefined) el.setAttribute('data-cap', t[k]);
        });
        all('[data-alt-i]').forEach(function (el) {
            var k = el.getAttribute('data-alt-i');
            if (t[k] !== undefined) el.setAttribute('alt', t[k]);
        });

        all('[data-l]').forEach(function (b) {
            var on = b.getAttribute('data-l') === lang;
            b.classList.toggle('a', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });


        var lbE = $('lb'); if (lbE && t._lb) lbE.setAttribute('aria-label', t._lb);
        [['lbX', '_lbX'], ['lbP', '_lbP'], ['lbN', '_lbN']].forEach(function (p) { var e = $(p[0]); if (e && t[p[1]]) e.setAttribute('aria-label', t[p[1]]); });
        var mdesc = d.querySelector('meta[name="description"]'); if (mdesc && t._desc) mdesc.setAttribute('content', t._desc);
        all('a[href^="creo.html"], a[href^="index.html"]').forEach(function (a) {
            var h = a.getAttribute('href'), hash = h.indexOf('#') > -1 ? h.slice(h.indexOf('#')) : '', base = h.split('#')[0].split('?')[0];
            a.setAttribute('href', base + '?lang=' + lang + hash);
        });
        renderPricing(lang);
        try { localStorage.setItem('seku_lang', lang); history.replaceState(null, '', '?lang=' + lang + location.hash); } catch (e) {}
    }

    all('[data-l]').forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); });
    });

    var hd = $('hd'), mnav = $('mnav'), bur = $('bur'), mo = false;
    function menu(o) {
        if (o === mo) return;
        mo = o;
        hd.classList.toggle('mo', o);
        mnav.classList.toggle('on', o);
        mnav.setAttribute('aria-hidden', o ? 'false' : 'true');
        bur.setAttribute('aria-expanded', o ? 'true' : 'false');
        if (o) { Lk.on(); } else { Lk.off(); }
    }
    if (bur) bur.addEventListener('click', function () { menu(!mo); });

    all('.nav a, .mnav nav a').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var h = a.getAttribute('href');
            if (!h || h.charAt(0) !== '#') return;
            var el = $(h.slice(1));
            if (!el) return;
            e.preventDefault();
            if (h === '#pricing') {
                var acc = el.querySelector('details');
                if (acc) acc.open = true;
            }
            var go = function () { el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' }); };
            if (mo) { menu(false); requestAnimationFrame(go); } else go();
        });
    });

    var lastY = 0, tick = false;
    function onScroll() {
        tick = false;
        var y = window.pageYOffset || 0;
        hd.classList.toggle('sc', y > 12);
        if (!mo) {
            if (y > lastY + 8 && y > 240) hd.classList.add('hide');
            else if (y < lastY - 6 || y < 120) hd.classList.remove('hide');
        } else { hd.classList.remove('hide'); }
        lastY = y;
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener('resize', function () { if (mo && innerWidth > 1024) menu(false); });
    onScroll();

    var lb = $('lb'), lbImg = $('lbImg'), lbCap = $('lbCap'), lbCnt = $('lbCnt'), lbTh = $('lbTh'), lbSt = $('lbSt');
    var items = [], cur = 0, lastBtn = null, tb = [], S = { s: 1, x: 0, y: 0 };

    function resetZoom() { S = { s: 1, x: 0, y: 0 }; lbImg.style.transform = ''; }
    function applyZoom() { lbImg.style.transform = S.s > 1 ? 'translate3d(' + S.x + 'px,' + S.y + 'px,0) scale(' + S.s + ')' : ''; }

    function buildThumbs() {
        lbTh.innerHTML = '';
        tb = [];
        items.forEach(function (it, i) {
            var t = d.createElement('button');
            t.type = 'button';
            t.setAttribute('aria-label', it.cap);
            var ti = d.createElement('img');
            ti.src = it.src;
            ti.alt = '';
            t.appendChild(ti);
            t.addEventListener('click', function () { showLb(i); });
            lbTh.appendChild(t);
            tb.push(t);
        });
    }

    function showLb(i) {
        if (!items.length) return;
        cur = (i + items.length) % items.length;
        resetZoom();
        lbImg.src = items[cur].src;
        lbImg.alt = items[cur].alt || items[cur].cap;
        lbCap.textContent = items[cur].cap;
        lbCnt.textContent = (cur + 1) + ' / ' + items.length;
        tb.forEach(function (t, k) { t.classList.toggle('a', k === cur); });
    }

    function closeLb() {
        if (!lb.classList.contains('on')) return;
        lb.classList.remove('on');
        lb.setAttribute('aria-hidden', 'true');
        Lk.off();
        if (lastBtn) lastBtn.focus({ preventScroll: true });
    }

    /* Кожен кейс (section.case) має власну медіатеку: фото цього кейсу, за потреби розширені з manifest.json (case-01, case-02 ...) */
    var caseSecs = all('section.case');
    all('section.case .shot').forEach(function (btn) {
        btn.addEventListener('click', function () {
            lastBtn = btn;
            var sec = btn.closest('section.case');
            var cEl = sec.querySelector('[data-case-cover]');
            var key = cEl ? cEl.getAttribute('data-case-cover') : 'case-' + ('0' + (caseSecs.indexOf(sec) + 1)).slice(-2);
            var local = {};
            var srcs = Array.prototype.map.call(sec.querySelectorAll('.shot'), function (s) {
                var im = s.querySelector('img'), src = im ? im.getAttribute('src') : '';
                local[src] = { cap: s.getAttribute('data-cap') || '', alt: im ? (im.getAttribute('alt') || '') : '' };
                return src;
            });
            var kEl = sec.querySelector('.ch .k');
            var baseCap = kEl ? kEl.textContent.replace(/[()]/g, '').replace(/\s+/g, ' ').trim() : key;
            var clicked = btn.querySelector('img') ? btn.querySelector('img').getAttribute('src') : srcs[0];
            var get = window.CasesMedia ? window.CasesMedia.getImages(key, srcs) : Promise.resolve(srcs);
            get.then(function (list) {
                items = list.map(function (src, idx) {
                    var l = local[src];
                    return { src: src, cap: l && l.cap ? l.cap : baseCap + ' — ' + (idx + 1), alt: l ? l.alt : '' };
                });
                buildThumbs();
                Lk.on();
                lb.classList.add('on');
                lb.setAttribute('aria-hidden', 'false');
                showLb(Math.max(0, list.indexOf(clicked)));
                if ($('lbX')) $('lbX').focus({ preventScroll: true });
            });
        });
    });

    if ($('lbX')) $('lbX').addEventListener('click', closeLb);
    if ($('lbP')) $('lbP').addEventListener('click', function () { showLb(cur - 1); });
    if ($('lbN')) $('lbN').addEventListener('click', function () { showLb(cur + 1); });
    lb.addEventListener('click', function (e) {
        if (e.target === lb || e.target === lbSt || e.target.className === 'lb-main') closeLb();
    });
    lbImg.addEventListener('click', function () {
        if (S.s > 1) resetZoom(); else { S.s = 2; applyZoom(); }
    });
    if (window.SekuSwipe) window.SekuSwipe(lb, function () { showLb(cur + 1); }, function () { showLb(cur - 1); }, function () { return S.s > 1; });

    var pm = $('pdfM'), pin = $('pdfName'), perr = $('pdfE'), pgo = $('pdfGo'), toast = $('toast'), pOn = false, tt;
    var activePdfUrl = 'assets/pdf/Serhii-Kuzmych-Portfolio-UA.pdf';
    function T(k) { var l = d.documentElement.lang === 'en' ? 'en' : 'uk', D = window.SEKU_I18N || {}; return (D[l] && D[l][k]) || ''; }

    function say(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('on');
        clearTimeout(tt);
        tt = setTimeout(function () { toast.classList.remove('on'); }, 3000);
    }

    function openPdf() {
        var isEn = d.documentElement.lang === 'en';
        activePdfUrl = isEn ? 'assets/pdf/Serhii-Kuzmych-Portfolio-EN.pdf' : 'assets/pdf/Serhii-Kuzmych-Portfolio-UA.pdf';
        var baseName = isEn ? 'Serhii-Kuzmych-Portfolio-EN' : 'Serhii-Kuzmych-Portfolio-UA';
        pOn = true;
        if (pin) pin.value = baseName;
        if (perr) perr.textContent = '';
        if ($('pdfFile')) $('pdfFile').textContent = baseName + '.pdf';
        if ($('pdfSz')) $('pdfSz').textContent = (isEn ? 'EN · PDF' : 'UA · PDF');
        pm.classList.add('on');
        pm.setAttribute('aria-hidden', 'false');
        Lk.on();
    }

    function closePdf() {
        if (!pOn) return;
        pOn = false;
        pm.classList.remove('on');
        pm.setAttribute('aria-hidden', 'true');
        Lk.off();
    }

    all('.pdfb').forEach(function (b) { b.addEventListener('click', openPdf); });
    all('[data-close]').forEach(function (b) { b.addEventListener('click', closePdf); });
    if (pgo) {
        pgo.addEventListener('click', function () {
            var val = (pin && pin.value ? pin.value : 'Serhii-Kuzmych-Portfolio').trim().replace(/\.pdf$/i, '');
            if (!val) { if (perr) perr.textContent = T('pdf_err'); return; }
            var a = d.createElement('a');
            a.href = activePdfUrl;
            a.download = val + '.pdf';
            d.body.appendChild(a);
            a.click();
            a.remove();
            closePdf();
            say(T('pdf_toast'));
        });
    }

    d.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (lb && lb.classList.contains('on')) closeLb();
            else if (pOn) closePdf();
            else if (mo) menu(false);
        } else if (lb && lb.classList.contains('on')) {
            if (e.key === 'ArrowLeft') showLb(cur - 1);
            else if (e.key === 'ArrowRight') showLb(cur + 1);
        }
    });

    var saved = null;
    try { saved = localStorage.getItem('seku_lang'); } catch (e) {}
    var initLang = new URLSearchParams(location.search).get('lang') || saved || 'uk';
    setLang(initLang === 'en' ? 'en' : 'uk');
})();
