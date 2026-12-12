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
        }, { threshold: .14, rootMargin: '0px 0px -5% 0px' });
        all('.rv').forEach(function (el) { io.observe(el); });
    } else {
        all('.rv').forEach(function (el) { el.classList.add('in'); });
    }

    var dict = {
        uk: {
            _title: 'CREO — Креативний дизайн від SEKU.DESIGN',
            _desc: 'Рекламні креативи, презентації та товарна інфографіка для брендів і бізнесу. Портфоліо CREO від SEKU.DESIGN.',
            _lb: 'Медіагалерея',
            _lbX: 'Закрити',
            _lbP: 'Попереднє',
            _lbN: 'Наступне',
            creo_nav_top: 'Головна',
            creo_nav_approach: 'Підхід',
            creo_nav_work: 'Проєкти',
            creo_nav_pricing: 'Ціни',
            creo_nav_contact: 'Контакти',
            to_web: 'На Веб',
            sw_web: 'Веб-розробка',
            sw_creo: 'CREO дизайн',
            nav_why: 'Чому я',
            nav_services: 'Послуги',
            nav_stack: 'Стек',
            nav_cases: 'Кейси',
            nav_creo: 'CREO',
            nav_contact: 'Контакти',
            nav_aria: 'Головна навігація',
            home_aria: 'На головну сторінку',
            menu_open: 'Відкрити меню',
            menu_close: 'Закрити меню',
            pdf_btn: 'Завантажити PDF',
            pdf_k: '(PDF)',
            pdf_title: 'Завантажити PDF?',
            pdf_desc: 'Портфоліо у форматі PDF українською мовою. Назву файлу можна змінити.',
            pdf_name: 'Назва файлу',
            pdf_cancel: 'Скасувати',
            pdf_go: 'Завантажити',
            pdf_close: 'Закрити',
            pdf_err: 'Вкажіть назву файлу',
            pdf_toast: 'Завантаження розпочато',
            hero_k: '(Creative direction · Visual communication)',
            hero_h1a: 'Візуал, який',
            hero_h1b: 'пояснює цінність',
            hero_p: 'Створюю дизайн, який допомагає бренду чітко донести пропозицію, привернути увагу потрібної аудиторії та послідовно представити продукт.',
            hero_btn: 'Переглянути проєкти',
            meta_1: '(75+ реалізованих проєктів)',
            meta_2: '(Social · Editorial · Product)',
            meta_3: '(Ukraine / Worldwide)',
            intro_k: '(Підхід)',
            intro_h: 'Дизайн починається<br>з <span class="o">завдання бізнесу</span>',
            intro_p: 'Спочатку розбираюся, що саме потрібно донести аудиторії. Потім підбираю візуальну мову, структуру та формат, щоб повідомлення було зрозумілим у потрібному каналі.',
            work_k: '(Selected work)',
            work_h: 'Три напрямки.<br><span class="o">Одна логіка — ясна подача.</span>',
            work_p: 'Кожен формат вирішує конкретну комунікаційну задачу: від першого контакту до детального пояснення продукту.',
            social_h: 'Креативи, які<br><span class="o">зупиняють увагу</span>',
            social_p: 'Візуальна система для регулярної комунікації та рекламних кампаній. Підлаштовую композицію й акценти під аудиторію, формат і мету публікації.',
            view_project: 'Переглянути добірку <b>↗</b>',
            social_client: 'Агентства · експерти · нерухомість · fashion',
            social_scope: 'Концепція / дизайн / адаптації',
            pres_h: 'Структура, що<br><span class="o">розкриває пропозицію</span>',
            pres_p: 'Перетворюю великий обсяг інформації на послідовну історію: що ви пропонуєте, кому це підходить і чому варто розглянути співпрацю.',
            pres_client: 'SMM · консалтинг · архітектура',
            pres_scope: 'Структура / візуальна концепція / верстка',
            info_h: 'Переваги продукту<br><span class="o">видно з першого погляду</span>',
            info_p: 'Допомагаю покупцеві швидше зорієнтуватися в характеристиках, комплектації та відмінностях товару. Готую візуали для карток і маркетплейсів.',
            info_client: 'Prom · OLX · e-commerce',
            info_scope: 'Інформаційна архітектура / дизайн / адаптації',
            process_k: '(Як відбувається робота)',
            step1_h: 'Контекст',
            step1_p: 'Уточнюю ціль, аудиторію, канал комунікації та матеріали бренду.',
            step2_h: 'Концепція',
            step2_p: 'Визначаю структуру, візуальний напрям і ключові акценти.',
            step3_h: 'Дизайн',
            step3_p: 'Створюю макети та адаптую їх до потрібних форматів.',
            step4_h: 'Фіналізація',
            step4_p: 'Перевіряю матеріали й передаю готові файли для використання.',
            cta_k: '(Обговоримо вашу задачу)',
            cta_h: 'Є ідея або продукт?<br><span class="wh">Знайдемо точну</span> форму подачі',
            cta_p: 'Розкажіть, що потрібно донести аудиторії. Я запропоную формат і напрямок роботи після короткого обговорення.',
            back_home: '← Повернутися до вебпортфоліо',
            footer_note: 'Вартість залежить від задачі та обсягу робіт.',
            price_summary: 'Орієнтири вартості',
            price_note: 'Попередні орієнтири. Фінальна оцінка залежить від обсягу, складності та матеріалів.',
            price_rate: 'Для англійської версії використано довідковий курс 1 USD = 45.2543 UAH (11 Dec 2026); суми округлено в більший бік.'
        },
        en: {
            _title: 'CREO — Creative Design by SEKU.DESIGN',
            _desc: 'Advertising creatives, business presentations, and product infographics by SEKU.DESIGN.',
            _lb: 'Media gallery',
            _lbX: 'Close',
            _lbP: 'Previous',
            _lbN: 'Next',
            creo_nav_top: 'Home',
            creo_nav_approach: 'Approach',
            creo_nav_work: 'Work',
            creo_nav_pricing: 'Pricing',
            creo_nav_contact: 'Contact',
            to_web: 'To Web',
            sw_web: 'Web development',
            sw_creo: 'CREO design',
            nav_why: 'Why me',
            nav_services: 'Services',
            nav_stack: 'Stack',
            nav_cases: 'Cases',
            nav_creo: 'CREO',
            nav_contact: 'Contact',
            nav_aria: 'Main navigation',
            home_aria: 'Back to homepage',
            menu_open: 'Open menu',
            menu_close: 'Close menu',
            pdf_btn: 'Download PDF',
            pdf_k: '(PDF)',
            pdf_title: 'Download PDF?',
            pdf_desc: 'Portfolio as a PDF in English. You can rename the file before saving.',
            pdf_name: 'File name',
            pdf_cancel: 'Cancel',
            pdf_go: 'Download',
            pdf_close: 'Close',
            pdf_err: 'Please enter a file name',
            pdf_toast: 'Download started',
            hero_k: '(Creative direction · Visual communication)',
            hero_h1a: 'Visuals that',
            hero_h1b: 'communicate value',
            hero_p: 'I create design that helps brands communicate their offer clearly, reach the right audience and present products with purpose.',
            hero_btn: 'Explore selected work',
            meta_1: '(75+ completed projects)',
            meta_2: '(Social · Editorial · Product)',
            meta_3: '(Ukraine / Worldwide)',
            intro_k: '(Approach)',
            intro_h: 'Design starts with<br><span class="o">a business objective</span>',
            intro_p: 'I first clarify what the audience needs to understand. Then I shape the visual language, structure and format so the message works in its intended channel.',
            work_k: '(Selected work)',
            work_h: 'Three disciplines.<br><span class="o">One clear way to communicate.</span>',
            work_p: 'Each format solves a communication task — from the first impression to a detailed product explanation.',
            social_h: 'Creative that<br><span class="o">earns attention</span>',
            social_p: 'A visual system for consistent brand communication and advertising campaigns. Composition and emphasis are tailored to the audience, format and purpose.',
            view_project: 'Explore the selection <b>↗</b>',
            social_client: 'Agencies · experts · real estate · fashion',
            social_scope: 'Concept / design / adaptations',
            pres_h: 'A structure that<br><span class="o">makes the offer clear</span>',
            pres_p: 'I turn complex information into a coherent story: what you offer, who it is for and why the opportunity deserves consideration.',
            pres_client: 'SMM · consulting · architecture',
            pres_scope: 'Structure / visual concept / layout',
            info_h: 'Product benefits<br><span class="o">at a glance</span>',
            info_p: 'I help shoppers understand product features, contents and differences faster. Visuals are prepared for product listings and marketplaces.',
            info_client: 'Prom · OLX · e-commerce',
            info_scope: 'Information architecture / design / adaptations',
            process_k: '(How the work takes shape)',
            step1_h: 'Context',
            step1_p: 'I clarify the goal, audience, communication channel and brand assets.',
            step2_h: 'Concept',
            step2_p: 'I define the structure, visual direction and key messages.',
            step3_h: 'Design',
            step3_p: 'I create layouts and adapt them to the required formats.',
            step4_h: 'Delivery',
            step4_p: 'I review the materials and deliver ready-to-use files.',
            cta_k: '(Let’s discuss your project)',
            cta_h: 'Have an idea or a product?<br><span class="wh">Let’s find the right</span> way to present it',
            cta_p: 'Tell me what your audience needs to understand. I’ll suggest a suitable format and direction after a short conversation.',
            back_home: '← Back to web portfolio',
            footer_note: 'The fee depends on the scope and complexity of the work.',
            price_summary: 'Indicative pricing',
            price_note: 'Initial reference prices. The final estimate depends on scope, complexity and supplied materials.',
            price_rate: 'English prices use the reference rate of 1 USD = 45.2543 UAH (11 Dec 2026) and are rounded up to the next whole dollar.'
        }
    };

    var priceRows = {
        uk: $('priceList').innerHTML,
        en: '<li><span>Post / cover</span><b>$12</b></li>' +
            '<li><span>Story</span><b>$12</b></li>' +
            '<li><span>Ad creative with adaptations</span><b>$16</b></li>' +
            '<li><span>Carousel up to 3 slides</span><b>$16</b></li>' +
            '<li><span>Carousel 4–8 slides</span><b>$22</b></li>' +
            '<li><span>Extra slide in carousel</span><b>$3</b></li>' +
            '<li><span>Animated creative</span><b>$23</b></li>' +
            '<li><span>Video editing</span><b>$28</b></li>' +
            '<li><span>Product cover</span><b>$10</b></li>' +
            '<li><span>Covers for up to 10 products</span><b>$56</b></li>' +
            '<li><span>Infographics up to 5 slides</span><b>$34</b></li>' +
            '<li><span>Infographics up to 10 slides</span><b>$60</b></li>' +
            '<li><span>Extra slide after 10</span><b>$6</b></li>' +
            '<li><span>Presentation / proposal up to 10 slides</span><b>$34</b></li>' +
            '<li><span>Presentation / proposal up to 20 slides</span><b>$78</b></li>' +
            '<li><span>Extra presentation slide</span><b>$4</b></li>' +
            '<li><span>Premium presentation with infographics & strategy</span><b>$153</b></li>' +
            '<li><span>Full concept + commercial proposal</span><b>$102</b></li>'
    };

    function T(k) {
        var l = d.documentElement.lang === 'en' ? 'en' : 'uk';
        return (dict[l] && dict[l][k]) || dict.uk[k] || '';
    }

    var hd = $('hd'), mnav = $('mnav'), bur = $('bur'), mo = false, lastY = 0, tick = false, hdLock = 0;

    function setLang(lang) {
        var t = dict[lang] || dict.uk;
        d.documentElement.lang = lang;
        d.title = t._title;
        var md = d.querySelector('meta[name="description"]');
        if (md) md.setAttribute('content', t._desc);

        all('[data-t]').forEach(function (el) {
            var v = t[el.getAttribute('data-t')];
            if (v !== undefined) el.textContent = v;
        });
        all('[data-t-html]').forEach(function (el) {
            var v = t[el.getAttribute('data-t-html')];
            if (v !== undefined) el.innerHTML = v;
        });
        all('[data-ta]').forEach(function (el) {
            var v = t[el.getAttribute('data-ta')];
            if (v !== undefined) el.setAttribute('aria-label', v);
        });

        $('priceList').innerHTML = priceRows[lang] || priceRows.uk;

        var lbE = $('lb'); if (lbE && t._lb) lbE.setAttribute('aria-label', t._lb);
        [['lbX', '_lbX'], ['lbP', '_lbP'], ['lbN', '_lbN']].forEach(function (p) { var e = $(p[0]); if (e && t[p[1]]) e.setAttribute('aria-label', t[p[1]]); });
        var mdesc = d.querySelector('meta[name="description"]'); if (mdesc && t._desc) mdesc.setAttribute('content', t._desc);
        all('a[href^="creo.html"], a[href^="index.html"]').forEach(function (a) {
            var h = a.getAttribute('href'), hash = h.indexOf('#') > -1 ? h.slice(h.indexOf('#')) : '', base = h.split('#')[0].split('?')[0];
            a.setAttribute('href', base + '?lang=' + lang + hash);
        });
        all('[data-lang]').forEach(function (b) {
            var on = b.getAttribute('data-lang') === lang;
            b.classList.toggle('a', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        hdLock = Date.now() + 900;
        hd.classList.remove('hide');
        bur.setAttribute('aria-label', T(mo ? 'menu_close' : 'menu_open'));

        try {
            localStorage.setItem('seku_lang', lang);
            history.replaceState(null, '', '?lang=' + lang);
        } catch (e) {}
    }

    all('[data-lang]').forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    function menu(o) {
        if (o === mo) return;
        mo = o;
        hd.classList.toggle('mo', o);
        mnav.classList.toggle('on', o);
        mnav.setAttribute('aria-hidden', o ? 'false' : 'true');
        bur.setAttribute('aria-expanded', o ? 'true' : 'false');
        bur.setAttribute('aria-label', T(o ? 'menu_close' : 'menu_open'));
        if (o) {
            Lk.on();
            hd.classList.remove('hide');
            var f = mnav.querySelector('a');
            if (f) f.focus({ preventScroll: true });
        } else {
            Lk.off();
        }
    }

    bur.addEventListener('click', function () { menu(!mo); });
    window.addEventListener('resize', function () { if (mo && innerWidth > 1024) menu(false); });

    all('.nav a, .mnav nav a').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var h = a.getAttribute('href');
            if (!h || h.charAt(0) !== '#') return;
            e.preventDefault();
            var el = $(h.slice(1));
            var scrollToEl = function () {
                if (el) el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
            };
            if (mo) { menu(false); requestAnimationFrame(scrollToEl); } else scrollToEl();
        });
    });

    function onScroll() {
        tick = false;
        var y = window.pageYOffset || 0;
        hd.classList.toggle('sc', y > 12);
        if (!mo && Date.now() > hdLock) {
            if (y > lastY + 8 && y > 240) hd.classList.add('hide');
            else if (y < lastY - 6 || y < 120) hd.classList.remove('hide');
        }
        lastY = y;
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    /* ===================== CREO FOLDER GALLERIES (#lb) ===================== */
    var items = [], lb = $('lb'), img = $('lbImg'), cap = $('lbCap'), cnt = $('lbCnt'), th = $('lbTh'), st = $('lbSt'),
        cur = 0, lastBtn = null, tb = [], S = { s: 1, x: 0, y: 0 };

    function resetZoom() { S = { s: 1, x: 0, y: 0 }; img.style.transform = ''; }
    function applyZoom() { img.style.transform = S.s > 1 ? 'translate3d(' + S.x + 'px,' + S.y + 'px,0) scale(' + S.s + ')' : ''; }

    function buildThumbs() {
        th.innerHTML = '';
        tb = [];
        items.forEach(function (it, i) {
            var t = d.createElement('button');
            t.type = 'button';
            t.setAttribute('aria-label', it.cap);
            var ti = d.createElement('img');
            ti.src = it.src;
            ti.alt = '';
            t.appendChild(ti);
            t.addEventListener('click', function () { showSlide(i); });
            th.appendChild(t);
            tb.push(t);
        });
    }

    function showSlide(i) {
        if (!items.length) return;
        cur = (i + items.length) % items.length;
        resetZoom();
        img.src = items[cur].src;
        img.alt = items[cur].cap;
        cap.textContent = items[cur].cap;
        cnt.textContent = (cur + 1) + ' / ' + items.length;
        tb.forEach(function (t, k) { t.classList.toggle('a', k === cur); });
    }

    all('.case-image[data-gallery]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
            lastBtn = btn;
            var key = btn.getAttribute('data-gallery');
            var fallbackSrc = btn.querySelector('img').getAttribute('src');
            var titleEl = btn.closest('.creo-case').querySelector('h3');
            var baseCap = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : key;

            var list = window.CasesMedia
                ? await window.CasesMedia.getImages(key, [fallbackSrc])
                : [fallbackSrc];

            items = list.map(function (src, idx) {
                return { src: src, cap: baseCap + ' — ' + (idx + 1) };
            });

            buildThumbs();
            Lk.on();
            lb.classList.add('on');
            lb.setAttribute('aria-hidden', 'false');
            showSlide(0);
            $('lbX').focus({ preventScroll: true });
        });
    });

    function closeLb() {
        if (!lb.classList.contains('on')) return;
        lb.classList.remove('on');
        lb.setAttribute('aria-hidden', 'true');
        Lk.off();
        if (lastBtn) lastBtn.focus({ preventScroll: true });
    }

    $('lbX').addEventListener('click', closeLb);
    $('lbP').addEventListener('click', function () { showSlide(cur - 1); });
    $('lbN').addEventListener('click', function () { showSlide(cur + 1); });
    lb.addEventListener('click', function (e) {
        if (e.target === lb || e.target === st || e.target.className === 'lb-main') closeLb();
    });
    img.addEventListener('click', function () {
        if (S.s > 1) resetZoom(); else { S.s = 2; applyZoom(); }
    });
    if (window.SekuSwipe) window.SekuSwipe(lb, function () { showSlide(cur + 1); }, function () { showSlide(cur - 1); }, function () { return S.s > 1; });

    /* ===================== PDF MODAL ===================== */
    var PDF = {
        uk: { file: 'assets/pdf/Serhii-Kuzmych-CREO-UA.pdf', name: 'Serhii-Kuzmych-CREO-UA', size: 0, tag: 'UA' },
        en: { file: 'assets/pdf/Serhii-Kuzmych-CREO-EN.pdf', name: 'Serhii-Kuzmych-CREO-EN', size: 0, tag: 'EN' }
    };
    var pm = $('pdfM'), pin = $('pdfName'), perr = $('pdfE'), pgo = $('pdfGo'), toast = $('toast'), pLast = null, pOn = false, tt;
    function fmt(b, l) { var m = (b / 1048576).toFixed(1); return l === 'en' ? m + ' MB' : m.replace('.', ',') + ' МБ'; }
    function clean(v) { return v.replace(/\.pdf\s*$/i, '').replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '').trim().slice(0, 120); }
    function lang() { return d.documentElement.lang === 'en' ? 'en' : 'uk'; }

    function openPdf(from) {
        var l = lang(), p = PDF[l];
        pLast = from || null;
        pOn = true;
        pin.value = p.name;
        perr.textContent = '';
        $('pdfFile').textContent = p.name + '.pdf';
        $('pdfSz').textContent = p.tag + ' · PDF' + (p.size ? ' · ' + fmt(p.size, l) : '');
        pgo.classList.remove('busy');
        if (mo) menu(false);
        pm.classList.add('on');
        pm.setAttribute('aria-hidden', 'false');
        Lk.on();
        setTimeout(function () { pin.focus({ preventScroll: true }); pin.select(); }, 60);
    }

    function closePdf() {
        if (!pOn) return;
        pOn = false;
        pm.classList.remove('on');
        pm.setAttribute('aria-hidden', 'true');
        Lk.off();
        if (pLast) pLast.focus({ preventScroll: true });
    }

    function say(msg) {
        toast.textContent = msg;
        toast.classList.add('on');
        clearTimeout(tt);
        tt = setTimeout(function () { toast.classList.remove('on'); }, 3200);
    }

    function doPdf() {
        var n = clean(pin.value);
        if (!n) { perr.textContent = T('pdf_err'); pin.focus(); return; }
        var p = PDF[lang()], fn = n + '.pdf';
        var a = d.createElement('a');
        a.href = p.file;
        a.download = fn;
        d.body.appendChild(a);
        a.click();
        a.remove();
        closePdf();
        say(T('pdf_toast'));
    }

    all('.pdfb').forEach(function (b) { b.addEventListener('click', function () { openPdf(b); }); });
    all('[data-close]').forEach(function (b) { b.addEventListener('click', closePdf); });
    pgo.addEventListener('click', doPdf);
    pin.addEventListener('input', function () { perr.textContent = ''; });
    pin.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doPdf(); } });

    d.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (lb.classList.contains('on')) closeLb();
            else if (pOn) closePdf();
            else if (mo) menu(false);
        } else if (lb.classList.contains('on')) {
            if (e.key === 'ArrowLeft') showSlide(cur - 1);
            else if (e.key === 'ArrowRight') showSlide(cur + 1);
        }
    });

    // Обкладинки з manifest.json: перше фото папки creo-<назва> (або cover.*)
    if (window.CasesMedia) {
        all('.case-image[data-gallery]').forEach(function (btn) {
            var key = btn.getAttribute('data-gallery'), im = btn.querySelector('img');
            window.CasesMedia.getCover(key).then(function (src) {
                if (!src || !im) return;
                im.src = src;
                if (key === 'creo-social') { var hero = d.querySelector('.art-frame img'); if (hero) hero.src = src; }
            });
        });
    }

    var params = new URLSearchParams(location.search);
    var saved = null;
    try { saved = localStorage.getItem('seku_lang'); } catch (e) {}
    var initLang = params.get('lang') || saved || 'uk';
    setLang(initLang === 'en' ? 'en' : 'uk');
})();
