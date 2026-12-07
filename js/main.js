(function () {
            var d = document, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
            function $(s) {return d.getElementById(s)}
            function all(s) {return Array.prototype.slice.call(d.querySelectorAll(s))}
            var Lk = {n: 0, y: 0, on: function () {if (this.n++ === 0) {this.y = window.pageYOffset || 0; d.body.style.top = (-this.y) + 'px'; d.body.classList.add('nos')}}, off: function () {if (--this.n === 0) {d.body.classList.remove('nos'); d.body.style.top = ''; var h = d.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, this.y); h.style.scrollBehavior = ''}}};
            d.documentElement.classList.add('js');
            function count(el) {
                if (el._c) return; el._c = 1;
                var to = +el.getAttribute('data-to'), pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '';
                if (rm) {el.textContent = pre + to + suf; return }
                var t0 = performance.now(), du = 1500;
                (function f(t) {var p = Math.min(1, (t - t0) / du), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(f)})(t0);
            }
            var io = new IntersectionObserver(function (es) {
                es.forEach(function (e) {
                    if (!e.isIntersecting) return;
                    var t = e.target; t.classList.add('in'); io.unobserve(t);
                    if (t.classList.contains('rv')) setTimeout(function () {t.classList.remove('rv', 'in')}, 2600);
                    if (t.classList.contains('cnt')) count(t);
                    Array.prototype.forEach.call(t.querySelectorAll('.cnt'), count);
                })
            }, {threshold: .18, rootMargin: '0px 0px -5% 0px'});
            all('.rv,.cnt').forEach(function (el) {io.observe(el)});
            var sk = all('.sk .tr .fl');
            var io2 = new IntersectionObserver(function (es) {es.forEach(function (e) {if (e.isIntersecting) {e.target.parentNode.classList.add('in'); io2.unobserve(e.target)} })}, {threshold: .5});
            sk.forEach(function (el) {io2.observe(el)});

            var shots = all('.shot'), lb = $('lb'), img = $('lbImg'), cap = $('lbCap'), cnt = $('lbCnt'), th = $('lbTh'), st = $('lbSt'),
                cur = 0, last = null, tb = [], built = false, S = {s: 1, x: 0, y: 0}, ptr = {}, dist0 = 0, s0 = 1, o = {x: 0, y: 0}, p0 = {x: 0, y: 0}, moved = false, scY = 0;
            function reset() {S = {s: 1, x: 0, y: 0}; img.style.transform = ''}
            function apply() {img.style.transform = (S.s > 1 || S.x || S.y) ? 'translate3d(' + S.x + 'px,' + S.y + 'px,0) scale(' + S.s + ')' : ''}
            function clampPan() {var mx = img.offsetWidth * (S.s - 1) / 2, my = img.offsetHeight * (S.s - 1) / 2; S.x = Math.max(-mx, Math.min(mx, S.x)); S.y = Math.max(-my, Math.min(my, S.y))}
            function build() {
                if (built) return; built = true;
                shots.forEach(function (b, i) {
                    var t = d.createElement('button'); t.type = 'button'; t.setAttribute('aria-label', b.getAttribute('data-cap'));
                    var ti = d.createElement('img'); ti.src = b.querySelector('img').src; ti.alt = ''; ti.decoding = 'async'; t.appendChild(ti);
                    t.addEventListener('click', function () {show(i)}); th.appendChild(t); tb.push(t);
                });
            }
            shots.forEach(function (b, i) {b.addEventListener('click', function () {last = b; open(i)})});
            function show(i) {
                cur = (i + shots.length) % shots.length;
                var im = shots[cur].querySelector('img');
                reset(); img.classList.add('sw');
                setTimeout(function () {
                    img.onload = function () {img.classList.remove('sw')};
                    img.src = im.src; img.alt = im.alt;
                    if (img.complete) img.classList.remove('sw');
                }, rm ? 0 : 130);
                cap.textContent = shots[cur].getAttribute('data-cap');
                cnt.textContent = (cur + 1) + ' / ' + shots.length;
                tb.forEach(function (t, k) {t.classList.toggle('a', k === cur)});
                if (tb[cur]) tb[cur].scrollIntoView({inline: 'center', block: 'nearest', behavior: rm ? 'auto' : 'smooth'});
            }
            function open(i) {
                build(); Lk.on();
                lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false');
                var im = shots[i].querySelector('img'); img.src = im.src; img.alt = im.alt; img.classList.remove('sw');
                show(i); $('lbX').focus({preventScroll: true});
            }
            function close() {
                lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true');
                Lk.off();
                if (last) last.focus({preventScroll: true});
            }
            $('lbX').addEventListener('click', close);
            $('lbP').addEventListener('click', function () {show(cur - 1)});
            $('lbN').addEventListener('click', function () {show(cur + 1)});
            lb.addEventListener('click', function (e) {if (moved) return; var c = e.target; if (c === lb || c === st || c.className === 'lb-main') close()});
            function dd() {var k = Object.keys(ptr), a = ptr[k[0]], b = ptr[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y)}
            st.addEventListener('pointerdown', function (e) {
                ptr[e.pointerId] = {x: e.clientX, y: e.clientY}; moved = false; img.classList.add('g');
                if (Object.keys(ptr).length === 2) {dist0 = dd() || 1; s0 = S.s}
                else {o = {x: S.x, y: S.y}; p0 = {x: e.clientX, y: e.clientY}}
            });
            st.addEventListener('pointermove', function (e) {
                if (!ptr[e.pointerId]) return; ptr[e.pointerId] = {x: e.clientX, y: e.clientY};
                var n = Object.keys(ptr).length, far = Math.abs(e.clientX - p0.x) + Math.abs(e.clientY - p0.y) > 6;
                if (n === 2) {S.s = Math.max(1, Math.min(4, s0 * dd() / dist0)); moved = true; clampPan(); apply()}
                else if (S.s > 1) {S.x = o.x + e.clientX - p0.x; S.y = o.y + e.clientY - p0.y; if (far) moved = true; clampPan(); apply()}
                else if (far) moved = true;
            });
            function up(e) {
                if (!ptr[e.pointerId]) return;
                var n = Object.keys(ptr).length, dx = e.clientX - p0.x, dy = e.clientY - p0.y;
                delete ptr[e.pointerId];
                var k = Object.keys(ptr);
                if (!k.length) img.classList.remove('g');
                else {o = {x: S.x, y: S.y}; p0 = {x: ptr[k[0]].x, y: ptr[k[0]].y}}
                if (n === 1 && S.s === 1 && e.type === 'pointerup') {
                    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) show(cur + (dx < 0 ? 1 : -1));
                    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.4) close();
                }
                if (S.s < 1.05) reset();
            }
            st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up); st.addEventListener('pointerleave', function (e) {if (e.pointerType === 'mouse') up(e)});
            img.addEventListener('click', function () {
                if (moved) return;
                if (S.s > 1) reset(); else {S.s = 2.2; S.x = 0; S.y = 0; apply()}
            });
            d.addEventListener('keydown', function (e) {
                if (!lb.classList.contains('on')) return;
                if (e.key === 'Escape') close();
                else if (e.key === 'ArrowLeft') show(cur - 1);
                else if (e.key === 'ArrowRight') show(cur + 1);
                else if (e.key === 'Home') show(0);
                else if (e.key === 'End') show(shots.length - 1);
                else if (e.key === 'Tab') {
                    var f = Array.prototype.slice.call(lb.querySelectorAll('button')).filter(function (b) {return b.offsetParent !== null});
                    var a = f.indexOf(d.activeElement);
                    if (e.shiftKey && a <= 0) {e.preventDefault(); f[f.length - 1].focus()}
                    else if (!e.shiftKey && a === f.length - 1) {e.preventDefault(); f[0].focus()}
                }
            });

            var I18N = window.SEKU_I18N;
            function setLang(l) {
                var t = I18N[l] || I18N.uk;
                d.documentElement.lang = l;
                d.title = t._title;
                var md = d.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t._desc);
                all('[data-i]').forEach(function (el) {var k = el.getAttribute('data-i'); if (t[k] != null) el.innerHTML = t[k]});
                all('[data-cap-i]').forEach(function (el) {var k = el.getAttribute('data-cap-i'); if (t[k] != null) el.setAttribute('data-cap', t[k])});
                all('[data-alt-i]').forEach(function (el) {var k = el.getAttribute('data-alt-i'); if (t[k] != null) el.setAttribute('alt', t[k])});
                all('[data-ia]').forEach(function (el) {var k = el.getAttribute('data-ia'); if (t[k] != null) el.setAttribute('aria-label', t[k])});
                lb.setAttribute('aria-label', t._lb); $('lbX').setAttribute('aria-label', t._lbX); $('lbP').setAttribute('aria-label', t._lbP); $('lbN').setAttribute('aria-label', t._lbN);
                if (tb.length) shots.forEach(function (b, i) {if (tb[i]) tb[i].setAttribute('aria-label', b.getAttribute('data-cap'))});
                if (lb.classList.contains('on')) cap.textContent = shots[cur].getAttribute('data-cap');
                all('.lang button').forEach(function (b) {var on = b.getAttribute('data-l') === l; b.classList.toggle('a', on); b.setAttribute('aria-pressed', on ? 'true' : 'false')});
                if (window.SEKU_onLang) window.SEKU_onLang(l);
                try {localStorage.setItem('seku_lang', l)} catch (e) { }
            }
            all('.lang button').forEach(function (b) {b.addEventListener('click', function () {setLang(b.getAttribute('data-l'))})});
            try {var sv = localStorage.getItem('seku_lang'); if (sv && I18N[sv] && sv !== 'uk') setLang(sv)} catch (e) { }
        
            /* ===================== HEADER · MENU · SCROLLSPY · PDF (added) ===================== */
            function T(k) {var l = d.documentElement.lang === 'en' ? 'en' : 'uk'; return (I18N[l] && I18N[l][k]) || (I18N.uk[k]) || ''}
            var hd = $('hd'), mnav = $('mnav'), bur = $('bur'), mo = false, lastY = 0, tick = false, hdLock = 0;
            function menu(o) {
                if (o === mo) return; mo = o;
                hd.classList.toggle('mo', o); mnav.classList.toggle('on', o);
                mnav.setAttribute('aria-hidden', o ? 'false' : 'true');
                bur.setAttribute('aria-expanded', o ? 'true' : 'false');
                bur.setAttribute('aria-label', T(o ? 'menu_close' : 'menu_open'));
                if (o) {Lk.on(); hd.classList.remove('hide'); var f = mnav.querySelector('a'); if (f) f.focus({preventScroll: true})} else Lk.off();
            }
            window.SEKU_onLang = function () {hdLock = Date.now() + 900; hd.classList.remove('hide'); bur.setAttribute('aria-label', T(mo ? 'menu_close' : 'menu_open'))};
            bur.addEventListener('click', function () {menu(!mo)});
            window.addEventListener('resize', function () {if (mo && innerWidth > 1024) menu(false)});
            function go(id) {
                var el = id === 'top' ? null : $(id);
                if (id === 'top') {window.scrollTo({top: 0, behavior: rm ? 'auto' : 'smooth'})}
                else if (el) {el.scrollIntoView({behavior: rm ? 'auto' : 'smooth', block: 'start'})}
                try {history.replaceState(null, '', id === 'top' ? location.pathname + location.search : '#' + id)} catch (e) { }
            }
            all('.brand, .nav a, .mnav nav a').forEach(function (a) {
                a.addEventListener('click', function (e) {
                    var h = a.getAttribute('href'); if (!h || h.charAt(0) !== '#') return;
                    e.preventDefault(); var id = h.slice(1);
                    if (mo) {menu(false); requestAnimationFrame(function () {go(id)})} else go(id);
                });
            });
            var spy = ['why', 'services', 'stack', 'cases', 'contact'];
            function onScroll() {
                tick = false; var y = window.pageYOffset || 0;
                hd.classList.toggle('sc', y > 12);
                if (!mo && Date.now() > hdLock) {if (y > lastY + 8 && y > 240) hd.classList.add('hide'); else if (y < lastY - 6 || y < 120) hd.classList.remove('hide')}
                lastY = y;
                var cur = '', lim = innerHeight * .4;
                spy.forEach(function (id) {var e = $(id); if (e && e.getBoundingClientRect().top <= lim) cur = id});
                all('.nav a, .mnav nav a').forEach(function (a) {
                    var on = a.getAttribute('href') === '#' + cur; a.classList.toggle('a', on);
                    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
            }
            window.addEventListener('scroll', function () {if (!tick) {tick = true; requestAnimationFrame(onScroll)}}, {passive: true});
            onScroll();

            var PDF = {
                uk: {file: 'assets/pdf/Serhii-Kuzmych-Portfolio-UA.pdf', name: 'Serhii-Kuzmych-Portfolio-UA', size: 7327039, tag: 'UA'},
                en: {file: 'assets/pdf/Serhii-Kuzmych-Portfolio-EN.pdf', name: 'Serhii-Kuzmych-Portfolio-EN', size: 7061917, tag: 'EN'}
            };
            var pm = $('pdfM'), pin = $('pdfName'), perr = $('pdfE'), pgo = $('pdfGo'), toast = $('toast'), pLast = null, pOn = false, tt;
            function fmt(b, l) {var m = (b / 1048576).toFixed(1); return l === 'en' ? m + ' MB' : m.replace('.', ',') + ' МБ'}
            function clean(v) {
                return v.replace(/\.pdf\s*$/i, '').replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().replace(/^\.+|\.+$/g, '').slice(0, 120);
            }
            function lang() {return d.documentElement.lang === 'en' ? 'en' : 'uk'}
            function openPdf(from) {
                var l = lang(), p = PDF[l]; pLast = from || null; pOn = true;
                pin.value = p.name; perr.textContent = '';
                $('pdfFile').textContent = p.name + '.pdf';
                $('pdfSz').textContent = p.tag + ' · PDF · ' + fmt(p.size, l);
                pgo.classList.remove('busy');
                if (mo) menu(false);
                pm.classList.add('on'); pm.setAttribute('aria-hidden', 'false'); Lk.on();
                setTimeout(function () {pin.focus({preventScroll: true}); pin.select()}, 60);
            }
            function closePdf() {
                if (!pOn) return; pOn = false;
                pm.classList.remove('on'); pm.setAttribute('aria-hidden', 'true'); Lk.off();
                if (pLast) pLast.focus({preventScroll: true});
            }
            function say(msg) {
                toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt);
                tt = setTimeout(function () {toast.classList.remove('on')}, 3200);
            }
            function link(url, name) {var a = d.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener'; d.body.appendChild(a); a.click(); a.parentNode.removeChild(a)}
            function doPdf() {
                var n = clean(pin.value);
                if (!n) {perr.textContent = T('pdf_err'); pin.focus(); return}
                var p = PDF[lang()], fn = n + '.pdf';
                pgo.classList.add('busy');
                var fin = function () {closePdf(); say(T('pdf_toast'))};
                if (window.fetch && /^https?:/.test(location.protocol)) {
                    fetch(p.file).then(function (r) {if (!r.ok) throw 0; return r.blob()}).then(function (b) {
                        var u = URL.createObjectURL(b); link(u, fn); setTimeout(function () {URL.revokeObjectURL(u)}, 8000); fin();
                    }).catch(function () {link(p.file, fn); fin()});
                } else {link(p.file, fn); fin()}
            }
            all('.pdfb').forEach(function (b) {b.addEventListener('click', function () {openPdf(b)})});
            all('[data-close]').forEach(function (b) {b.addEventListener('click', closePdf)});
            pgo.addEventListener('click', doPdf);
            pin.addEventListener('input', function () {perr.textContent = ''});
            pin.addEventListener('keydown', function (e) {if (e.key === 'Enter') {e.preventDefault(); doPdf()}});
            d.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') {if (pOn) closePdf(); else if (mo) menu(false)}
                else if (e.key === 'Tab' && pOn) {
                    var f = Array.prototype.slice.call(pm.querySelectorAll('button,input')).filter(function (x) {return x.offsetParent !== null});
                    var a = f.indexOf(d.activeElement);
                    if (e.shiftKey && a <= 0) {e.preventDefault(); f[f.length - 1].focus()}
                    else if (!e.shiftKey && a === f.length - 1) {e.preventDefault(); f[0].focus()}
                }
            });
            var qm = location.search.match(/[?&]lang=(uk|en)/);
            if (qm && I18N[qm[1]]) setLang(qm[1]);
        })();
